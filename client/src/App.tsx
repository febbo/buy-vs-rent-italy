import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Calculator from "@/pages/calculator";

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="italy-calculator-theme">
      <TooltipProvider>
        <Calculator />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
