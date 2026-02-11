async function testCreateMovie() {
    try {
        // 1. Login as Admin
        console.log('🔐 Logging in as Admin...');
        const loginResponse = await fetch('http://localhost:5001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@movieapi.com',
                password: 'admin123'
            })
        });

        if (!loginResponse.ok) {
            const errorText = await loginResponse.text();
            throw new Error(`Login failed: ${loginResponse.status} ${errorText}`);
        }

        const loginData = await loginResponse.json();
        const token = loginData.token;
        console.log('✅ Login successful! Token received.');

        // 2. Create Movie
        console.log('\n🎬 Creating a new movie...');
        const movieData = {
            nome: "Test Movie " + Date.now(),
            descricao: "A test movie description",
            urlVideo: "https://example.com/video.mp4",
            imagemCapa: "https://example.com/image.jpg",
            categoria: "acao"
        };

        const createResponse = await fetch('http://localhost:5001/api/movies', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(movieData)
        });

        if (!createResponse.ok) {
            const errorText = await createResponse.text();
            throw new Error(`Create movie failed: ${createResponse.status} ${errorText}`);
        }

        const createData = await createResponse.json();
        console.log('✅ Movie created successfully!');
        console.log('📦 Movie Data:', createData);

    } catch (error) {
        console.error('❌ Error testing movie creation:');
        console.error(error.message);
    }
}

testCreateMovie();
