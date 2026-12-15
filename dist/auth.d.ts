export type AuthorizationResult = {
    url: string;
    redirectUri: string;
    state: string;
    verifier: string;
};
export declare function authorize(mode: 'max' | 'console'): Promise<AuthorizationResult>;
export type ExchangeResult = {
    type: 'success';
    refresh: string;
    access: string;
    expires: number;
} | {
    type: 'failed';
};
export declare function exchange(input: string, verifier: string, redirectUri: string, expectedState?: string): Promise<ExchangeResult>;
export type RefreshResult = {
    type: 'success';
    refresh: string;
    access: string;
    expires: number;
} | {
    type: 'failed';
    status: number;
    undispatched?: boolean;
};
/**
 * Exchange a refresh token for a new access/refresh token pair.
 * Refresh tokens may rotate after a request reaches the provider. Retrying an
 * ambiguous 5xx or response-body failure can replay an already consumed token,
 * so each call makes exactly one token request once a request may have been
 * dispatched. Network/timeout failures where we got no usable response are
 * retried with bounded exponential backoff; undispatched failures (DNS lookup,
 * refused/unreachable connect) are also marked undispatched so callers do not
 * block the token.
 */
export declare function refreshToken(refreshTokenValue: string): Promise<RefreshResult>;
