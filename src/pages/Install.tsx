import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Smartphone, Monitor, CheckCircle, Apple, Chrome } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const Install = () => {
  const navigate = useNavigate();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(isIOSDevice);

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setIsInstalled(true);
    }

    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            Instalar Calculadora de Impressos
          </h1>
          <p className="text-muted-foreground">
            Instale o app para acesso rápido sem navegador
          </p>
        </div>

        {isInstalled ? (
          <Card className="bg-success/10 border-success">
            <CardContent className="flex items-center gap-4 pt-6">
              <CheckCircle className="w-12 h-12 text-success" />
              <div>
                <h3 className="text-lg font-semibold text-success">App já instalado!</h3>
                <p className="text-muted-foreground">
                  Você já pode usar o app na sua tela inicial.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Android/Chrome Install */}
            {deferredPrompt && (
              <Card className="bg-card border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Chrome className="w-6 h-6 text-primary" />
                    Instalar Agora
                  </CardTitle>
                  <CardDescription>
                    Clique para instalar diretamente no seu dispositivo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={handleInstall} className="w-full" size="lg">
                    <Download className="w-5 h-5 mr-2" />
                    Instalar App
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* iOS Instructions */}
            {isIOS && (
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Apple className="w-6 h-6" />
                    Instalar no iPhone/iPad
                  </CardTitle>
                  <CardDescription>
                    Siga os passos abaixo para instalar
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        1
                      </span>
                      <p className="text-muted-foreground">
                        Toque no botão <strong>Compartilhar</strong> (ícone de quadrado com seta) na barra do Safari
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        2
                      </span>
                      <p className="text-muted-foreground">
                        Role para baixo e toque em <strong>"Adicionar à Tela de Início"</strong>
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        3
                      </span>
                      <p className="text-muted-foreground">
                        Confirme tocando em <strong>"Adicionar"</strong>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Desktop Instructions */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-6 h-6" />
                  Instalar no Computador
                </CardTitle>
                <CardDescription>
                  Use Chrome ou Edge para instalar
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <p className="text-muted-foreground">
                    Clique no ícone de <strong>instalação</strong> na barra de endereço (ícone de computador com seta)
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <p className="text-muted-foreground">
                    Clique em <strong>"Instalar"</strong> no diálogo que aparecer
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Mobile Instructions */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-6 h-6" />
                  Instalar no Android
                </CardTitle>
                <CardDescription>
                  Adicione à tela inicial
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <p className="text-muted-foreground">
                    Toque no menu <strong>⋮</strong> (três pontos) no Chrome
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <p className="text-muted-foreground">
                    Selecione <strong>"Adicionar à tela inicial"</strong> ou <strong>"Instalar app"</strong>
                  </p>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        <div className="text-center pt-4">
          <Button variant="outline" onClick={() => navigate("/")}>
            Voltar para Calculadora
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Install;

