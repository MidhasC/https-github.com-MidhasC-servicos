#!/usr/bin/env bash
# Publica o código deste projeto no repositório GitHub conectado ao projeto Skip.
#
# Alvo (verificado): https://github.com/MidhasC/https-github.com-MidhasC-servicos
# Ramo: main
#
# ATENÇÃO:
# - Execute este script em uma CÓPIA LOCAL deste projeto, com git instalado
#   e credenciais válidas para a conta GitHub "MidhasC" (token ou SSH).
# - NÃO use este script no repositório MidhasC/servicos (sistema original).
#
# Uso:
#   chmod +x publish-to-github.sh
#   ./publish-to-github.sh

set -euo pipefail

REPO_URL="https://github.com/MidhasC/https-github.com-MidhasC-servicos.git"
BRANCH="main"

echo "==> Repositório alvo: ${REPO_URL}"
echo "==> Ramo: ${BRANCH}"
echo

# 1. Garante que é um repositório git e aponta para o remoto correto.
if [ ! -d .git ]; then
  echo "==> Inicializando repositório git local..."
  git init
fi

git checkout -B "${BRANCH}"

if git remote get-url origin >/dev/null 2>&1; then
  echo "==> Atualizando remote 'origin'..."
  git remote set-url origin "${REPO_URL}"
else
  echo "==> Adicionando remote 'origin'..."
  git remote add origin "${REPO_URL}"
fi

# 2. Prepara a árvore de trabalho.
echo "==> Adicionando arquivos do projeto..."
git add -A

if git diff --cached --quiet; then
  echo "==> Nada novo para commitar (árvore já commitada)."
else
  echo "==> Criando commit..."
  git commit -m "App redesign MIDHAS Gestão (React + Vite + TypeScript + shadcn/ui)"
fi

# 3. Envia para o GitHub. O histórico atual do remoto contém apenas o commit
#    inicial 09c6e417 (README.md); este push adiciona o código do app.
echo "==> Enviando para o GitHub (push para '${BRANCH}')..."
if git push -u origin "${BRANCH}"; then
  echo
  echo "✔ Push concluído. Veja o commit em:"
  echo "  https://github.com/MidhasC/https-github.com-MidhasC-servicos/commits/${BRANCH}/"
  echo "  Hash do commit criado localmente: $(git rev-parse HEAD)"
else
  echo
  echo "✘ O push falhou. Erros comuns:"
  echo "  - 403/401: falta permissão ou credencial válida para 'MidhasC'." >&2
  echo "             Configure um token (git credential-manager, GH_TOKEN + gh auth login)"
  echo "             ou use SSH com 'git remote set-url origin git@github.com:MidhasC/https-github.com-MidhasC-servicos.git'."
  echo "  - Rede/proxy bloqueando github.com." >&2
  exit 1
fi
