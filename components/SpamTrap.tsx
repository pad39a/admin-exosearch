// Hidden from people. Web3Forms rejects a submission when "botcheck" is ticked,
// which bots that fill in every field tend to do.
export default function SpamTrap() {
  return (
    <input
      type="checkbox"
      name="botcheck"
      className="hidden"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
    />
  );
}
