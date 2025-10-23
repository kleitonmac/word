// Arquivo CSS
import './App.css'
// Componentes
import StartsScreen from './components/StartsScreen';
import Game from './components/Game';
import GameOver from './components/Gameover';
/// Hooks
import { useState, useCallback, useEffect, use } from 'react';
/// Dados
import { WordsList } from './data/word';


// Estágios do jogo
const stages = [
  {id: 1, name: "start"},
  {id: 2, name: "game"},
  {id: 3, name: "end"},
];

const guessesQty = 3;


function App() {
const [gameStage, setGameStage] = useState(stages[0].name);
const [words] = useState(WordsList);

const [pickedWord, setPickedWord] = useState("");
const [pickedCategory, setPickedCategory] = useState("");
const [letters, setLetters] = useState([]);

const [guessedLetters, setGuessedLetters] = useState([]);
const [wrongLetters, setWrongLetters] = useState([]);
const [guesses, setGuesses] = useState(guessesQty);
const [score, setScore] = useState(0);

// Função para escolher a palavra e a categoria
const pickWordAndCategory = useCallback(() => {
  // Escolher uma categoria aleatória
  const categories = Object.keys(words);
  const category = categories[Math.floor(Math.random() * Object.keys(categories).length)];

  // Escolher uma palavra aleatória da categoria escolhida
  const word = words[category][Math.floor(Math.random() * words[category].length)];

  return {word, category};
}, [words]);

// Função para iniciar o jogo
const startGame = useCallback(() => {
  // limpar todas as letras
  clearLettersStates();
  // Escolher palavra e categoria
  const { word, category } = pickWordAndCategory();
  // Criar um array de letras
  let wordLetters = word.split("");
  wordLetters = wordLetters.map((l) => l.toLowerCase());

  console.log(word, category);

  setPickedCategory(category);
  setPickedWord(word);
  setLetters(wordLetters);
  setGameStage(stages[1].name);
}, [pickWordAndCategory]);


// Função para verificar a palavra
const verifyLetter = (letter) => {
     const normalizedLetter = letter.toLowerCase();
     // Verificar se a letra já foi utilizada
     if(guessedLetters.includes(normalizedLetter) || 
     wrongLetters.includes(normalizedLetter)
    ){
      return;
     }
     // Verificar se a letra faz parte da palavra
     if(letters.includes(normalizedLetter)){
      setGuessedLetters((actualGuessedLetters) => [
        ...actualGuessedLetters,
        normalizedLetter,
      ]);
     } else {
      setWrongLetters((actualWrongLetters) => [
        ...actualWrongLetters,
        normalizedLetter,
      ]);
      setGuesses((actualGuesses) => actualGuesses - 1);
     }
  // Escolher uma palavra aleatória
};

// Função para limpar os estados das letras
const clearLettersStates = () => {
  setGuessedLetters([]);
  setWrongLetters([]);
};

// Efeito para checar o fim do jogo
useEffect(() => {
  if(guesses <=0){
    // Resetar todos os estados
    clearLettersStates();
   
    setGameStage(stages[2].name);
  }
}, [guesses]);

useEffect(() => {
  // Checar se o usuário ganhou
  const uniqueLetters = [...new Set(letters)];
   // Condição de vitória
   if(guessedLetters.length === uniqueLetters.length){
    // Adicionar pontos
     setScore((actualScore) => actualScore += 100);
     // Reiniciar o jogo com novo
     startGame();
   }
}, [guessedLetters, letters, startGame]);

const retry = () => {
  setScore(0);
  setGuesses(guessesQty);
  setGameStage(stages[0].name);
}

  return (
    <>
      <div className="App">
        {gameStage === 'start' && <StartsScreen startGame={startGame} />}
        {gameStage === 'game' && <Game 
        verifyLetter={verifyLetter}
        pickedWord={pickedWord} 
        pickedCategory={pickedCategory} 
        letters={letters} 
        guessedLetters={guessedLetters} 
        wrongLetters={wrongLetters} 
        guesses={guesses} 
        score={score} />}
        {gameStage === 'end' && <GameOver retry={retry} score={score}/>}
      </div>
      
    </>
  )
}

export default App;
