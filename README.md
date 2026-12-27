# ⚽ FutsalTuga Launcher

[![Versão](https://img.shields.io/github/v/release/Crisar004/futsaltuga-launcher?style=for-the-badge&color=38bdf8&label=Vers%C3%A3o)](https://github.com/Crisar004/futsaltuga-launcher/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

Cliente desktop oficial (open-source) em **Electron** para a sala **FutsalTuga** (HaxBall), com interface em **Português** e **Español**.

---

## 📥 Download (Windows)
👉 **[Transferir última versão (`releases/latest`)](https://github.com/Crisar004/futsaltuga-launcher/releases/latest)**

- **`FutsalTuga-Launcher-...-Portable.exe`** *(recomendado para testar)*: abre direto, sem instalar nada no sistema.
- **`FutsalTuga-Launcher-Setup-....exe`**: instalador normal com atalhos e atualizações automáticas.

## ✨ Funcionalidades
- **`F10` — Hub FutsalTuga:** Perfil & H2H, Rankings & Season, Golos em vídeo, Loja & Missões, Kits VIP e Check Low-ELO (`≤ -70`).
- **`F9` — Barra Lateral:** Comandos rápidos, apostas ao vivo, loja rápida e ajustes (FPS, Zoom, tamanho do chat).
- **`ESC` — Overlay em campo:** ELO em tempo real, stats 3v3 e missões diárias.
- **Fluidez:** Modo `Monitor` (VSync nativo) por defeito e opção de desbloquear `200 / 240 / 300 / 400 FPS` em Config.

## 🔒 Segurança & Código Aberto
- Todo o código-fonte do Launcher está público neste repositório para qualquer pessoa poder inspecionar antes de executar.
- O **Windows Defender SmartScreen** pode mostrar um aviso na 1.ª execução apenas porque o `.exe` não tem certificado de assinatura digital pago — basta clicar em **Mais informações → Executar mesmo assim** (ou usar a versão **Portable**).
- Quem preferir pode também correr diretamente a partir do código-fonte (abaixo).

## 🛠️ Correr a partir do código-fonte
```bash
git clone https://github.com/Crisar004/futsaltuga-launcher.git
cd futsaltuga-launcher
npm install
npm start
```
