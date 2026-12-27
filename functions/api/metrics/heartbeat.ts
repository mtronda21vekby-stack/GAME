import { telemetryPost } from "../_lib/admin-telemetry";

export const onRequestPost = telemetryPost("heartbeat");
