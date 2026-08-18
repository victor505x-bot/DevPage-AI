const textarea = document.querySelector(".texto-pagina");
const contador = document.querySelector(".contador-atual");

const botaoGerar = document.querySelector(".gerar");
const textoBotao = document.querySelector(".texto-botao");
const iconeGerar = document.querySelector(".icone-gerar");

const blocoCodigo = document.querySelector(".bloco-codigo");
const blocoSite = document.querySelector(".bloco-site");


// ======================================================
// CONTADOR DE CARACTERES
// ======================================================

textarea.addEventListener("input", () => {

    contador.textContent = textarea.value.length;

});


// ======================================================
// EXEMPLOS
// ======================================================

const exemplos = document.querySelectorAll(".exemplo");

exemplos.forEach((botao) => {

    botao.addEventListener("click", () => {

        textarea.value = botao.dataset.texto;

        contador.textContent = textarea.value.length;

        textarea.focus();

    });

});


// ======================================================
// PROMPT DA INTELIGÊNCIA ARTIFICIAL
// ======================================================

function criarPrompt(negocio) {

    return `
Você é um desenvolvedor Front-End profissional e especialista em UI/UX.

Sua tarefa é transformar a descrição de um negócio em uma landing page moderna, profissional e responsiva.

DESCRIÇÃO DO NEGÓCIO:

${negocio}


OBJETIVO:

Criar uma página que pareça ter sido desenvolvida por uma agência profissional.

Analise o segmento informado e adapte completamente:

- cores;
- tipografia;
- layout;
- textos;
- botões;
- seções;
- produtos;
- serviços;
- chamadas para ação.


REGRAS:

1. Use HTML5 semântico.

2. Use CSS3 puro.

3. Não utilize React.

4. Não utilize Bootstrap.

5. Não utilize Tailwind.

6. Não utilize frameworks externos.

7. Use Flexbox e CSS Grid.

8. A página deve ser totalmente responsiva.

9. Funcione bem em celular, tablet e computador.

10. Use variáveis CSS dentro de :root.

11. Crie uma identidade visual coerente com o negócio.

12. Crie textos reais em português do Brasil.

13. Não use Lorem Ipsum.

14. Não escreva "conteúdo aqui".

15. Não escreva "adicione seu conteúdo".

16. Não deixe textos genéricos.

17. Crie botões com efeitos hover.

18. Utilize transições suaves.

19. Adicione microanimações discretas.

20. Não dependa de imagens externas.

21. Para elementos visuais, utilize CSS, gradientes, SVG inline ou emojis quando apropriado.


ESTRUTURA:

Crie as seções necessárias para o negócio.

Quando fizer sentido, utilize:

- Header
- Menu
- Hero
- Sobre
- Benefícios
- Produtos
- Serviços
- Preços
- Depoimentos
- FAQ
- CTA
- Footer


ADAPTAÇÃO:

Se for restaurante:
crie cardápio, produtos, preços e chamada para pedido.

Se for barbearia:
crie serviços, profissionais, preços e agendamento.

Se for academia:
crie planos, modalidades, benefícios e matrícula.

Se for loja:
crie produtos, categorias, ofertas e compra.

Se for empresa de serviços:
crie serviços, diferenciais, benefícios e formulário/CTA.

Não copie esses exemplos.

Use apenas como referência para adaptar a estrutura.


REQUISITOS TÉCNICOS:

- Um único arquivo HTML.
- CSS dentro de <style>.
- JavaScript dentro de <script>.
- Sem arquivos externos de CSS.
- Sem arquivos externos de JavaScript.
- Sem dependências de frameworks.
- Use <!DOCTYPE html>.
- Use <html lang="pt-br">.
- Inclua meta viewport.
- O código deve funcionar diretamente no navegador.


IMPORTANTE:

Retorne SOMENTE o código HTML.

Não escreva explicações.

Não escreva comentários antes do código.

Não utilize Markdown.

Não utilize:

\`\`\`html

Comece diretamente com:

<!DOCTYPE html>
`;

}


// ======================================================
// GERAR PÁGINA
// ======================================================

async function gerarcodigo() {

    const negocio = textarea.value.trim();


    if (!negocio) {

        alert("Descreva seu negócio antes de gerar a página.");

        textarea.focus();

        return;

    }


    // Estado de carregamento

    botaoGerar.disabled = true;

    iconeGerar.textContent = "⏳";

    textoBotao.textContent = "Criando...";


    blocoCodigo.textContent =
        "A inteligência artificial está criando sua página...\n\n" +
        "Isso pode levar alguns segundos.";


    blocoSite.srcdoc = `
        <html>

            <body style="
                margin: 0;
                height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: Arial, sans-serif;
                background: #f5f5f5;
                color: #555;
            ">

                <div style="text-align:center">

                    <div style="
                        font-size: 35px;
                        margin-bottom: 15px;
                    ">
                        ⚡
                    </div>

                    <strong>
                        Criando sua página...
                    </strong>

                    <p>
                        A inteligência artificial está trabalhando.
                    </p>

                </div>

            </body>

        </html>
    `;


    try {

        const prompt = criarPrompt(negocio);


        // ==================================================
        // PUTER AI
        // ==================================================

        const resposta = await puter.ai.chat(
            prompt,
            {
                model: "gpt-5-nano",
                temperature: 0.7
            }
        );


        console.log("Resposta da IA:", resposta);


        // ==================================================
        // OBTÉM O HTML
        // ==================================================

        let resultado = resposta.message.content;


        // ==================================================
        // LIMPA MARKDOWN CASO A IA TENHA USADO
        // ==================================================

        resultado = resultado
            .replace(/^```html\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();


        // ==================================================
        // MOSTRA CÓDIGO
        // ==================================================

        blocoCodigo.textContent = resultado;


        // ==================================================
        // MOSTRA PREVIEW
        // ==================================================

        blocoSite.srcdoc = resultado;


    } catch (erro) {

        console.error("Erro ao gerar página:", erro);


        blocoCodigo.textContent =
            "❌ Não foi possível gerar a página.\n\n" +
            "Detalhes do erro:\n" +
            erro.message;


        blocoSite.srcdoc = `
            <html>

                <body style="
                    margin: 0;
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: Arial;
                    background: #f5f5f5;
                ">

                    <div style="text-align:center">

                        <h2>
                            😕 Algo deu errado
                        </h2>

                        <p>
                            Tente novamente em alguns segundos.
                        </p>

                    </div>

                </body>

            </html>
        `;

    } finally {

        // Volta ao estado normal

        botaoGerar.disabled = false;

        iconeGerar.textContent = "⚡";

        textoBotao.textContent = "Gerar página";

    }

}


// ======================================================
// COPIAR CÓDIGO
// ======================================================

async function copiarCodigo() {

    const codigo = blocoCodigo.textContent;


    if (
        !codigo ||
        codigo === "Seu código aparecerá aqui..."
    ) {

        alert("Gere uma página primeiro.");

        return;

    }


    try {

        await navigator.clipboard.writeText(codigo);

        mostrarToast("✅ Código copiado!");

    } catch (erro) {

        console.error(erro);

        alert("Não foi possível copiar o código.");

    }

}


// ======================================================
// LIMPAR
// ======================================================

function limpar() {

    textarea.value = "";

    contador.textContent = "0";

    blocoCodigo.textContent =
        "Seu código aparecerá aqui...";

    blocoSite.srcdoc = "";

    textarea.focus();

}


// ======================================================
// TOAST
// ======================================================

function mostrarToast(mensagem) {

    const toast = document.querySelector(".toast");

    toast.textContent = mensagem;

    toast.classList.add("mostrar");


    setTimeout(() => {

        toast.classList.remove("mostrar");

    }, 2500);

}