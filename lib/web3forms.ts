// Sends a form to Web3Forms, which emails it to the address the access key was
// created for. Throws with a readable message if the submission isn't accepted.
export async function submitToWeb3Forms(accessKey: string, formData: FormData) {
  formData.set("access_key", accessKey);
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Submission failed.");
  }
}
