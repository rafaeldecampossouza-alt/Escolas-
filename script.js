let key = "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";
let url = "https://api.groq.com/openai/v1/chat/completions";

async function clique() {
    let textarea = document.querySelector(".prompt").value.trim();

    if (!textarea) {
        alert("Escreve alguma coisa primeiro!");
        return;
    }

    let botao = document.querySelector("button");
    let codigo = document.querySelector(".bloco-codigo");
    let site = document.querySelector(".bloco-site");

    botao.textContent = "Gerando...";
    botao.disabled = true;
    codigo.textContent = "Aguarda um segundo...";
    site.srcdoc = "";

    console.log("Enviando prompt:", textarea);

    try {
        let resposta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + key
            },
            body: JSON.stringify({
                model: "openai/gpt-oss-120b",
                messages: [
                    {
                        role: "system",
                        content: "You are a silent web developer AI; output ONLY a single complete HTML file (inline CSS in <style> and JS in <script>) starting exactly with <!DOCTYPE html>."
                    },
                    {
                        role: "user",
                        content: textarea
                    }
                ]
            })
        });

        if (!resposta.ok) {
            throw new Error("Erro na API: " + resposta.status);
        }

        let dados = await resposta.json();
        let resultado = dados.choices[0].message.content;

        codigo.textContent = resultado;
        site.srcdoc = resultado;

        console.log("OK gerado!");

    } catch (erro) {
        console.error(erro);
        codigo.textContent = "Erro ao gerar o site.";
        alert("Algo deu errado.");

    } finally {
        botao.textContent = "🔥Gerar";
        botao.disabled = false;
    }
}