let botao = document.getElementById("botao-gerar")
let endereco = "https://api.groq.com/openai/v1/chat/completions"
import { chaveAPI} from "./config.js"

async function clickBotao() {
    let textoUsuario = document.getElementById("texta").value
    let blocoCodigo = document.getElementById("bloco-codigo")
    let resultadoCodigo = document.getElementById("resultado-codigo")
    let resposta = await fetch(endereco, {  
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
            {
                role: "system",
                content: "Você é um gerador de código HTML e CSS. Responda SOMENTE com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML. Siga EXATAMENTE o que o usuário pedir. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use rotate."
            },
            {
                role: "user",
                content: textoUsuario
            }]
        })
    })

    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content
    blocoCodigo.textContent = resultado
    resultadoCodigo.srcdoc = resultado
}

botao.addEventListener("click", clickBotao)