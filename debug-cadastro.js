async function debugCadastro() {
    console.log('🔍 Iniciando diagnóstico de cadastro...\n');

    try {
        // 1. Tentar Login
        console.log('1️⃣ Tentando login como Admin...');
        const loginRes = await fetch('http://localhost:5001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@movieapi.com',
                password: 'admin123'
            })
        });

        console.log(`   Status Login: ${loginRes.status}`);

        if (!loginRes.ok) {
            const text = await loginRes.text();
            console.log(`❌ Falha no login: ${text}`);
            return;
        }

        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log('✅ Login OK! Token obtido.\n');

        // 2. Tentar Cadastrar Filme
        console.log('2️⃣ Tentando cadastrar filme...');
        const filmeTeste = {
            nome: "Filme Teste " + Date.now(),
            descricao: "Descrição de teste para diagnóstico",
            urlVideo: "https://example.com/video.mp4",
            imagemCapa: "https://example.com/capa.jpg",
            categoria: "acao"
        };

        const cadastroRes = await fetch('http://localhost:5001/api/movies', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(filmeTeste)
        });

        console.log(`   Status Cadastro: ${cadastroRes.status} ${cadastroRes.statusText}`);
        const cadastroBody = await cadastroRes.text();
        console.log(`   Resposta Cadastro: ${cadastroBody}\n`);

        if (cadastroRes.status === 201) {
            console.log('✅ SUCESSO! O filme foi cadastrado corretamente.');
            console.log('   Se você não vê no banco, verifique se está conectado no banco correto.');
        } else if (cadastroRes.status === 304) {
            console.log('⚠️ ESTRANHO: O servidor retornou 304 para um POST. Isso indica problema de cache ou proxy.');
        } else {
            console.log('❌ FALHA: O cadastro não funcionou pelo motivo acima.');
        }

    } catch (error) {
        console.log('❌ ERRO CRÍTICO DE CONEXÃO:');
        console.log(error.message);
        console.log('\nVerifique se o servidor está rodando na porta 5001!');
    }
}

debugCadastro();
