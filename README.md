# Calculadora de Impressos

Aplicativo baseado no projeto original **Print Planner Pro** do Lovable. Calcula impressos por mídia ou mídias necessárias, com prévia, custos, histórico e exportação de PDF.

## Plataformas

| Plataforma | Entrega | Como instalar |
| --- | --- | --- |
| Windows | Instalador e versão portátil do Electron | Baixe os arquivos `.exe` no artefato `calculadora-windows` do GitHub Actions. |
| Android | APK de teste | Baixe `app-debug.apk` no artefato `calculadora-android-apk`. O Android pode pedir autorização para instalar um aplicativo fora da loja. |
| iPhone | Aplicativo web instalável (PWA) | Abra a página publicada pelo GitHub Pages no Safari e escolha **Compartilhar → Adicionar à Tela de Início**. |
| iOS Simulator | Build de teste para Mac | Baixe `calculadora-ios-simulator` nos artefatos do GitHub Actions. |

O projeto Capacitor iOS está configurado para empacotar os arquivos locais. Para instalar um aplicativo nativo em um iPhone físico ou distribuí-lo pela App Store, ainda são necessários uma conta Apple Developer, certificado e perfil de provisionamento. O artefato de simulador não instala em um iPhone físico.

## Desenvolvimento

Requer Node.js 22 ou superior e npm.

```sh
npm install
npm run dev
```

## Gerar os pacotes

```sh
# Windows (em Windows)
npm run desktop:build

# Android (com Android SDK)
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug

# iOS (em macOS com Xcode)
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```

O fluxo `.github/workflows/build-apps.yml` gera Windows, Android, simulador iOS e publica a PWA a cada alteração em `main`. Os arquivos do aplicativo são incluídos nos pacotes Electron e Capacitor, sem carregar o site Lovable em tempo de execução.

## Origem

Exportado do Lovable, projeto `8f372b9e-5193-4f01-88f4-ae5cac3104a2`, revisão `e24e0d86c4716d758a4828ef223b01ff2283fa08`. Esta cópia contém as adaptações para desktop e mobile. O arquivo binário opcional `bun.lockb` não foi incluído. Execute `npm install` para atualizar o `package-lock.json` conforme as dependências desta versão.
