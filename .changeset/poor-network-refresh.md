---
"@ex-machina/opencode-anthropic-auth": patch
---

Don't block an Anthropic refresh token after network failures that returned no response. DNS lookup failures, refused connects, connection resets and timeouts are now retried with exponential backoff, and no longer brick the credential for the life of the process when the network flakes. Failures after Anthropic has answered (5xx, malformed success bodies, or a response body that fails mid-read) still use the token exactly once and block it, because Anthropic may already have rotated it.
