-- Preferences remain private under the existing own-profile RLS policies.
BEGIN;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS onboarding_completed_at timestamptz;

-- Serialize retirement against any in-flight scheduler, settlement or stake.
LOCK TABLE public.prediction_rounds, public.prediction_bets, public.user_points IN ACCESS EXCLUSIVE MODE;
CREATE OR REPLACE FUNCTION public.place_prediction(_round_id uuid, _side text, _stake int)
RETURNS jsonb LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('ok', false, 'error', 'predictions_disabled');
$$;
CREATE OR REPLACE FUNCTION public.open_prediction_round(_asset text, _date date, _price numeric,
  _opens timestamptz, _locks timestamptz, _settles timestamptz)
RETURNS uuid LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$ SELECT NULL::uuid; $$;
CREATE OR REPLACE FUNCTION public.open_prediction_round_named(_asset text, _name text, _date date, _price numeric,
  _opens timestamptz, _locks timestamptz, _settles timestamptz)
RETURNS uuid LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$ SELECT NULL::uuid; $$;

-- Same refund bookkeeping as admin_cancel_round; open-status transition is
-- the idempotency guard. Already settled/cancelled rounds are never credited.
DO $$ DECLARE r record; b record; BEGIN
  FOR r IN UPDATE public.prediction_rounds SET status = 'cancelled'
    WHERE status = 'open' RETURNING id LOOP
    FOR b IN SELECT * FROM public.prediction_bets WHERE round_id = r.id LOOP
      UPDATE public.prediction_bets SET payout = b.stake WHERE id = b.id;
      UPDATE public.user_points SET balance = balance + b.stake, updated_at = now() WHERE user_id = b.user_id;
      INSERT INTO public.point_events (user_id, reason, delta) VALUES (b.user_id, 'prediction_refund', b.stake);
    END LOOP;
  END LOOP;
END $$;
SELECT cron.unschedule(jobid) FROM cron.job WHERE jobname = 'predictions-cron';
COMMIT;
