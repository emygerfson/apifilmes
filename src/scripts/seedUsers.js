const User = require('../models/User');

/**
 * Script para criar usuários padrão (Admin e User)
 * Execute: node src/scripts/seedUsers.js
 */

const defaultUsers = [
    {
        name: 'Administrador',
        email: 'admin@movieapi.com',
        password: 'admin123',
        role: 'admin'
    },
    {
        name: 'Usuário Comum',
        email: 'user@movieapi.com',
        password: 'user123',
        role: 'user'
    }
];

const seedUsers = async () => {
    try {
        console.log('🌱 Criando usuários padrão...\n');

        for (const userData of defaultUsers) {
            // Verificar se usuário já existe
            const existingUser = await User.findOne({ email: userData.email });

            if (existingUser) {
                console.log(`⚠️  Usuário ${userData.email} já existe. Pulando...`);
                continue;
            }

            // Criar usuário
            const user = await User.create(userData);
            const token = user.getSignedJwtToken();

            console.log(`✅ Usuário criado com sucesso!`);
            console.log(`   Nome: ${user.name}`);
            console.log(`   Email: ${user.email}`);
            console.log(`   Role: ${user.role}`);
            console.log(`   Token: ${token}\n`);
        }

        console.log('✅ Processo concluído!\n');
        console.log('📋 Credenciais de acesso:\n');
        console.log('👑 ADMIN:');
        console.log('   Email: admin@movieapi.com');
        console.log('   Senha: admin123\n');
        console.log('👤 USER:');
        console.log('   Email: user@movieapi.com');
        console.log('   Senha: user123\n');

    } catch (error) {
        console.error('❌ Erro ao criar usuários:', error.message);
        process.exit(1);
    }
};

module.exports = seedUsers;

// Se executado diretamente
if (require.main === module) {
    const connectDB = require('../config/database');

    connectDB().then(() => {
        seedUsers().then(() => {
            process.exit(0);
        });
    });
}
