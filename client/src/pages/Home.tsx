import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { BookOpen, HandHeart, Heart, Mail, Phone, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10" />
          <div className="container relative py-20 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Apoio e Acolhimento para{" "}
                  <span className="text-primary">Autistas e Suas Famílias</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Oferecemos suporte especializado, recursos educacionais e uma
                  comunidade acolhedora para crianças autistas e suas mães.
                  Juntos, construímos um futuro mais inclusivo.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="text-base">
                    <Heart className="mr-2 h-5 w-5" />
                    Fazer uma Doação
                  </Button>
                  {/* <Button size="lg" variant="outline" className="text-base">
                    Saiba Mais
                  </Button> */}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/hero-banner-illustration.jpg"
                    alt="Mães e crianças autistas em ambiente acolhedor"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="sobre" className="py-20 bg-secondary/20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Sobre Nossa Associação
              </h2>
              <p className="text-lg text-muted-foreground">
                Somos uma organização dedicada a promover o
                bem-estar, desenvolvimento e inclusão de crianças autistas e o
                apoio às suas famílias.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">Missão</h3>
                  <p className="text-muted-foreground">
                    Acolher e desenvolver crianças e seus familiares oferecendo
                    suporte para inclusão na sociedade viabilizando o
                    fortalecimento no vínculo familiar.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">Visão</h3>
                  <p className="text-muted-foreground">
                    Ser uma organização reconhecida pela excelência nos serviços
                    prestados.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">Valores</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Ética</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Transparência</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Responsabilidade</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Compromisso</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Solidariedade</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Honestidade</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Amor</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="/community-connection-illustration.jpg"
                    alt="Grupo de apoio de mães"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Nossos Serviços
              </h2>
              <p className="text-lg text-muted-foreground">
                Oferecemos uma gama completa de serviços especializados para
                atender às necessidades únicas de cada criança e família.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <HandHeart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Terapias Especializadas</CardTitle>
                  <CardDescription>
                    Terapia ocupacional, fonoaudiologia e psicologia com
                    profissionais experientes em transtorno do espectro autista.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Grupos de Apoio</CardTitle>
                  <CardDescription>
                    Encontros regulares para mães compartilharem experiências,
                    desafios e conquistas em um ambiente seguro e empático.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Recursos Educacionais</CardTitle>
                  <CardDescription>
                    Biblioteca especializada, workshops e materiais educativos
                    para famílias e educadores sobre autismo e desenvolvimento
                    infantil.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Atividades Sensoriais</CardTitle>
                  <CardDescription>
                    Espaços e atividades adaptadas para estimulação sensorial
                    adequada, respeitando as necessidades individuais de cada
                    criança.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Orientação Familiar</CardTitle>
                  <CardDescription>
                    Acompanhamento e orientação para pais e familiares sobre
                    estratégias de comunicação, comportamento e rotinas diárias.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <HandHeart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Suporte Emocional</CardTitle>
                  <CardDescription>
                    Atendimento psicológico individual e em grupo para mães e
                    familiares, fortalecendo a saúde mental e o bem-estar.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Nosso Impacto
                  </h2>
                  <p className="text-lg opacity-90 mb-6">
                    Ao longo dos anos, temos transformado vidas através do nosso
                    trabalho dedicado e do apoio da comunidade.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-4xl font-bold mb-2">500+</div>
                      <div className="text-sm opacity-90">
                        Famílias Atendidas
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold mb-2">1200+</div>
                      <div className="text-sm opacity-90">
                        Sessões Terapêuticas
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold mb-2">50+</div>
                      <div className="text-sm opacity-90">
                        Workshops Realizados
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold mb-2">95%</div>
                      <div className="text-sm opacity-90">
                        Satisfação das Famílias
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src="/helping-hands-illustration.jpg"
                      alt="Mãos unidas em apoio"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Donation CTA Section */}
        <section className="py-20 bg-gradient-to-br from-secondary/30 to-accent/20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-primary/20 shadow-xl">
                <CardContent className="p-8 md:p-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                        <img
                          src="/logo.jpeg"
                          alt="Apoio terapêutico"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <h2 className="text-3xl md:text-4xl font-bold">
                        Faça Parte Desta Transformação
                      </h2>
                      <p className="text-muted-foreground">
                        Sua doação permite que continuemos oferecendo serviços
                        gratuitos ou acessíveis para famílias que mais precisam.
                        Cada contribuição faz a diferença na vida de uma criança
                        e sua família.
                      </p>
                      <div className="space-y-3">
                        <Button size="lg" className="w-full text-base">
                          <Heart className="mr-2 h-5 w-5" />
                          Doar Agora
                        </Button>
                        <p className="text-sm text-center text-muted-foreground">
                          Doações são dedutíveis do imposto de renda
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contato" className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Entre em Contato
              </h2>
              <p className="text-lg text-muted-foreground">
                Estamos aqui para ajudar. Entre em contato conosco para mais
                informações sobre nossos serviços ou para agendar uma visita.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Telefone</CardTitle>
                  <CardDescription className="text-base">
                    (11) 1234-5678
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Email</CardTitle>
                  <CardDescription className="text-base">
                    contato@apoioautistas.org.br
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Redes Sociais</CardTitle>
                  <CardDescription className="text-base">
                    @apoioautistas
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
