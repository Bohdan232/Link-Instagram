import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CasinoDemo() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [balance, setBalance] = useState(1000);
  const [slotResults, setSlotResults] = useState(["❓", "❓", "❓"]);
  const [spinning, setSpinning] = useState(false);

  const games = [
    { name: "🎰 Слоты", desc: "Попробуй удачу в слотах" },
    { name: "🎲 Рулетка", desc: "Ставка на красное или чёрное" },
    { name: "🃏 Блэкджек", desc: "Карточная классика" },
  ];

  const slotIcons = ["🍒", "🍋", "🍊", "🍉", "⭐", "7️⃣"];

  const spinSlots = () => {
    if (spinning || balance <= 0) return;
    setSpinning(true);
    setBalance(balance - 50); // ставка 50$
    let spins = 0;
    const interval = setInterval(() => {
      setSlotResults([
        slotIcons[Math.floor(Math.random() * slotIcons.length)],
        slotIcons[Math.floor(Math.random() * slotIcons.length)],
        slotIcons[Math.floor(Math.random() * slotIcons.length)],
      ]);
      spins++;
      if (spins > 10) {
        clearInterval(interval);
        setSpinning(false);

        // проверка выигрыша
        if (
          slotResults[0] === slotResults[1] &&
          slotResults[1] === slotResults[2]
        ) {
          setBalance(balance + 500); // выигрыш
        }
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-black to-gray-900 text-white p-6 font-sans">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-wider animate-pulse">🔥 Casino Demo</h1>
        {loggedIn ? (
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold">Баланс: ${balance}</span>
            <Button variant="destructive" onClick={() => setLoggedIn(false)}>
              Выйти
            </Button>
          </div>
        ) : (
          <Button onClick={() => setLoggedIn(true)}>Войти</Button>
        )}
      </header>

      <main className="grid md:grid-cols-3 gap-6">
        {games.map((game, i) => (
          <Card key={i} className="bg-gradient-to-tr from-gray-800 via-gray-700 to-gray-900 border border-gray-600 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <CardContent className="p-6 text-center">
              <h2 className="text-2xl font-bold mb-2">{game.name}</h2>
              <p className="text-gray-400 mb-4">{game.desc}</p>
              {game.name === "🎰 Слоты" && loggedIn ? (
                <div className="space-y-4">
                  <div className="text-4xl flex justify-center gap-4 mb-2 animate-bounce">
                    {slotResults.map((icon, idx) => (
                      <span key={idx} className="transition-transform duration-200">{icon}</span>
                    ))}
                  </div>
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={spinSlots}
                    disabled={spinning}
                  >
                    {spinning ? "Крутим..." : "Играть (ставка 50$)"}
                  </Button>
                </div>
              ) : (
                <Button variant="secondary" className="w-full" disabled={!loggedIn}>
                  Играть
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </main>

      <footer className="mt-12 text-center text-gray-400 text-sm">
        © 2025 Casino Demo. Только для демонстрации UI.
      </footer>
    </div>
  );
}
