# Value Partners — instalação e operação

Projeto de preparação, não publicado. Base: ZIP v3 anúncios reais. A landing original recebe somente dois elementos (CSS e JS de indicação). Nenhuma imagem ou arquivo anterior foi substituído.

## Cadastro simplificado (V4.1)
Somente nome público, código exclusivo e status são solicitados. Datas, identificador e autoria são metadados automáticos. E-mail e senha continuam necessários exclusivamente para o gestor. A migration inicial foi simplificada para banco novo; se a V4 já foi instalada, revise a remoção das quatro colunas com backup antes de migrar.

## 1. Supabase
1. Crie um projeto na conta da empresa, escolha região e configure backups conforme o plano. No SQL Editor execute `supabase/migrations/001_partners.sql` uma única vez em banco novo. Não execute em banco existente sem revisão.
2. Authentication > Providers: habilite e-mail/senha e desabilite cadastro público (Allow new users to sign up). MFA não é exigido nesta versão. Configure limites de autenticação e SMTP próprio para recuperação. Configure Site URL `https://value-agencia-six.vercel.app` e redirect permitido exato `https://value-agencia-six.vercel.app/parceiros/` (sem wildcard). Configure política de senha forte.
3. Authentication > Users: crie/convidе o gestor pelo e-mail corporativo. Copie seu UUID. No SQL Editor, execute `insert into public.admin_users(user_id) values ('UUID_DO_GESTOR');` substituindo pelo UUID real. Não coloque o UUID ou senha no GitHub. O gestor entra com e-mail e senha. Para revogar: `update public.admin_users set active=false where user_id='UUID_DO_GESTOR';`. Revogue sessões no painel Auth se necessário. A RLS bloqueia operações futuras imediatamente; dados já exibidos não podem ser recuperados.
4. Programe limpeza periódica da tabela de limites (SQL agendado no Supabase): `delete from public.ref_limits where window_start < now()-interval '2 days';`. O hash do IP é pseudonimizado, não anônimo. Defina retenção dos registros de auditoria e política de privacidade.

## 2. Vercel e GitHub
No projeto existente, Settings > Environment Variables: SUPABASE_URL (URL do projeto), SUPABASE_ANON_KEY (chave anon legada), SUPABASE_SERVICE_ROLE_KEY (chave service_role legada, somente servidor), REF_RATE_SECRET (gere 32 bytes aleatórios, por exemplo `openssl rand -hex 32`). Nunca cole chaves no chat ou no repositório. Configure ambientes de preview separados de produção. O endpoint /api/config entrega apenas URL e chave anon pública. A chave privilegiada é usada exclusivamente na função de resolução pública com resposta mínima. Confirme que o projeto usa Node e aceita funções em /api, sem build estático que as descarte. Faça commit em branch de teste, confira preview e só depois faça merge autorizado. Não substitua configurações Vercel existentes sem revisão.

## 3. Manual do gestor
Acesse /parceiros/ e entre com e-mail e senha. Cadastre nome público e código (imutável), copie o link e envie ao parceiro. Edite dados ou desative o parceiro quando necessário. Os indicadores contam registros reais, não vendas. Sessão fica em memória: recarregar exige novo login. A tela pública de login é acessível, mas dados e operações são protegidos por RLS no servidor do Supabase. Não existe cadastro público de gestores. Para recuperação, use o e-mail cadastrado.

## 4. Atribuição e privacidade
O link válido é resolvido no servidor; o visitante pode optar por lembrar o código por 30 dias. Sem consentimento, funciona apenas na visita atual. A primeira indicação persistida válida prevalece. A mensagem do WhatsApp original é preservada e recebe nome/código; o link direto que não tinha texto recebe somente a identificação. A validação é assíncrona: clique antes da resposta ou falha de rede pode abrir a mensagem original. Não é prova de venda; o visitante pode editar a mensagem. Não há rastreamento entre dispositivos. O gestor confirma venda e comissão manualmente. Revise o aviso de privacidade e ofereça instruções para apagar dados locais (configurações do navegador > dados do site). Não há registro de leads ou cliques nesta versão.

## 5. Segurança e checklist antes de publicar
- Verifique cadastro público desligado, SMTP, limites Auth e política de senha forte.
- Teste usuário anônimo, usuário autenticado sem autorização, gestor desativado; todos devem falhar ao ler/escrever partners. Teste acesso a admin_users e audit_logs, tentativa de mudar código e excluir registro. Teste RPC público direto com anon: deve falhar.
- Confirme cabeçalhos reais no preview, CSP administrativa, recuperação de senha e carregamento do SDK CDN fixado em versão. Para produção, preferir hospedar SDK revisado localmente e remover CDN da CSP; dependência externa ainda não verificada neste ambiente. CSP da landing é report-only para não quebrar a experiência; validar e endurecer antes de ativar enforcement. Verifique se a rota /parceiros/ recebe os cabeçalhos.
- Confirme IP confiável no cabeçalho Vercel x-vercel-forwarded-for, rate limit e limpeza agendada. Limite compartilhado de 30 consultas/minuto por hash IP, não substitui proteção contra DDoS. Sem IP, todos compartilham bucket. Avalie WAF conforme volume.
- Valide recuperação de senha, sessão, links ativos/inativos, consentimento, expiração, dois parceiros, todos os botões, celular e desktop. Verifique logs, custos, backups, privacidade e revisão independente antes de produção.

## 6. Custos
Sem cotação atual verificada. Vercel Hobby não deve ser presumido adequado ao uso comercial; confirme plano comercial, funções, tráfego e limites. Supabase tem limites de banco, Auth, egress, backups e SMTP; confirme planos e preços oficiais em https://vercel.com/pricing e https://supabase.com/pricing. SMTP e WAF podem ter custos adicionais. Não foram contratados serviços.

## 7. Arquivos
Alterado: index.html (somente inclusão de CSS/JS). Novos: referral.js, referral.css, api/ref.js, api/config.js, parceiros/index.html, parceiros/panel.css, parceiros/panel.js, supabase/migrations/001_partners.sql, vercel.json, .env.example, .gitignore, tests/ref.test.cjs, README-PARTNERS.md. Todos os outros arquivos originais preservados.

## 8. Testes executados
`node --check` nos quatro JS novos; `node --test tests/ref.test.cjs` com mocks para validação de entrada, método HTTP, resolução, inativo, limite e indisponibilidade. Não houve execução real de SQL, Supabase, Vercel, navegador, recuperação de senha ou testes de segurança ponta a ponta. O checklist acima é pendente, não certificação de segurança.

## V4.2 — banco já instalado
Execute apenas `supabase/migrations/002_password_only.sql` se a 001 da V4.1 já foi executada. Não recrie tabelas. MFA deixa de ser exigido, reduzindo a proteção contra roubo de senha.
