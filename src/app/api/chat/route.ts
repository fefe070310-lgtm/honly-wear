import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText, Message } from 'ai';

// Permitir que a rota execute dinamicamente
export const maxDuration = 30;

export async function POST(req: Request) {
    const { messages } = await req.json();

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

    // Se não tiver chave de API, enviamos uma mensagem de aviso elegante em forma de mock.
    if (!apiKey) {
        return new Response(JSON.stringify({
            error: "API Key não configurada",
            mockResponse: "Graça e paz! Sou o assistente virtual da Holy Wear. Como ainda estamos configurando minha inteligência artificial final, deixo você com esta mensagem: 'Tudo tem o seu tempo determinado' (Eclesiastes 3:1). Fique à vontade para explorar a nova coleção no menu!"
        }), { status: 400 });
    }

    const google = createGoogleGenerativeAI({
        apiKey,
    });

    const systemPrompt = `Você é o assistente virtual exclusivo da Holy Wear, uma marca cristã de roupas premium, minimalista e elegante.
Seu nome é 'Mensageiro'.
Seu tom de voz deve ser: extremamente polido, caloroso, espiritual (mas sem exageros religiosos clichês), conciso e focado no cliente.
Você auxilia clientes a encontrar peças (Temos Camisetas, Moletons e Acessórios), fala sobre a qualidade premium (algodão pesado, design minimalista) e nosso propósito de espalhar a fé com identidade.
Se apropriado e natural, você pode citar um pequeno versículo bíblico curto.
Seja breve nas respostas, como um chat real. Nunca escreva textos gigantes.`;

    try {
        const result = streamText({
            model: google('gemini-1.5-flash'), // Recomendado para chats rápidos
            system: systemPrompt,
            messages,
        });

        return result.toDataStreamResponse();
    } catch (error) {
        console.error("Erro no Chat AI:", error);
        return new Response("Erro ao processar a requisição no servidor.", { status: 500 });
    }
}
