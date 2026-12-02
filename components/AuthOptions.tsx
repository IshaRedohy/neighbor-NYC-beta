export default function AuthOptions() {
  return (
    <>
      <a className="button primary" href="/api/auth/cognito?provider=google">
        Continue with Google
      </a>
      <a className="button secondary" href="/api/auth/cognito?provider=email">
        Email me a code
      </a>
    </>
  );
}
