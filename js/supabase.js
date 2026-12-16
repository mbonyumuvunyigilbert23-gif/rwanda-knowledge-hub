const SUPABASE_URL = "https://ioyqufnmuvcjhatbpzht.supabase.co";

const SUPABASE_KEY = "sb_publishable_eGvOvY2nO24-F3jaQYLhQA_4kYpV-ZS";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
(async function () {
  const { data, error } = await supabaseClient
    .from("articles")
    .select("title")
    .eq("status", "published")
    .limit(1);

  const message = document.createElement("p");
  message.textContent = error
    ? "Supabase connection failed"
    : "Supabase connected! Articles: " + data.length;

  document.body.appendChild(message);
})();
