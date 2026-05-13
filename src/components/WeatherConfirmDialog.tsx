import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CloudRain, Calendar, Check, X } from "lucide-react";
import { WeatherData, getBestTime } from "@/data/weatherData";

interface WeatherConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  weather?: WeatherData;
  reason?: string;
  city?: string;
  onConfirm: () => void;
  onReschedule: () => void;
}

const WeatherConfirmDialog = ({
  open, onOpenChange, weather, reason, city, onConfirm, onReschedule,
}: WeatherConfirmDialogProps) => {
  const bestTime = getBestTime(city);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-9 w-9 rounded-lg bg-[hsl(var(--warning))]/15 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-[hsl(var(--warning))]" />
            </div>
            <DialogTitle>Atenção: condições climáticas desfavoráveis</DialogTitle>
          </div>
          <DialogDescription>
            A IA detectou que o clima em <strong>{city}</strong> pode atrapalhar a execução desta tarefa.
          </DialogDescription>
        </DialogHeader>

        {weather && (
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <div className="flex items-center gap-2">
              <CloudRain className="h-5 w-5 text-[hsl(var(--info))]" />
              <span className="font-medium">{weather.description}</span>
              <span className="ml-auto text-2xl font-bold">{weather.temp}°C</span>
            </div>
            <p className="text-sm text-muted-foreground">
              <strong>Motivo:</strong> {reason}
            </p>
            <div className="flex items-center gap-2 text-sm text-accent pt-1 border-t">
              <Calendar className="h-4 w-4" />
              <span><strong>Sugestão da IA:</strong> {bestTime}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="gap-1.5">
            <X className="h-4 w-4" /> Cancelar
          </Button>
          <Button variant="secondary" onClick={onReschedule} className="gap-1.5">
            <Calendar className="h-4 w-4" /> Reagendar
          </Button>
          <Button onClick={onConfirm} className="gap-1.5 sm:ml-auto">
            <Check className="h-4 w-4" /> Confirmar mesmo assim
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WeatherConfirmDialog;
