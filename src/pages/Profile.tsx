import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AppNav from "@/components/AppNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { User, Mail, Calendar, Save, Lock } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-background">
      <AppNav />
      <main className="container py-8 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
          <p className="text-muted-foreground mb-6">Gerencie suas informações pessoais</p>

          {/* Header card */}
          <div className="rounded-lg border bg-card p-6 shadow-card mb-6 flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="gradient-brand text-primary-foreground text-2xl">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> {user?.email}
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                <Calendar className="h-3.5 w-3.5" />
                Membro desde {new Date(user?.createdAt || "").toLocaleDateString("pt-BR")}
              </p>
            </div>
          </div>

          {/* Edit form */}
          <div className="rounded-lg border bg-card p-6 shadow-card mb-6">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <User className="h-4 w-4 text-primary" /> Informações pessoais
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              PATCH /api/v1/users/:id
            </p>
            <form
              className="space-y-4"
              onSubmit={(e) => { e.preventDefault(); toast.success("Perfil atualizado"); }}
            >
              <div className="space-y-2">
                <Label>Nome</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" /> Salvar alterações
              </Button>
            </form>
          </div>

          {/* Password */}
          <div className="rounded-lg border bg-card p-6 shadow-card">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" /> Alterar senha
            </h3>
            <p className="text-xs text-muted-foreground mb-4">Proteja sua conta com uma senha forte</p>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setPassword(""); setNewPassword("");
                toast.success("Senha alterada com sucesso");
              }}
            >
              <div className="space-y-2">
                <Label>Senha atual</Label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Nova senha</Label>
                <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <Button type="submit" variant="secondary" className="gap-2">
                <Lock className="h-4 w-4" /> Alterar senha
              </Button>
            </form>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;
