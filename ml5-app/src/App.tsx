import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGamesStore } from './store';
import { fetchGames } from './api';

import './App.css'

const App = () => {
  const [searchParams, setSearchParams ] = useSearchParams();
  let patch = searchParams.get('patch');
  const games = useGamesStore((state) => state.games);
  const updateGames = useGamesStore((state) => state.updateGames);
  useEffect(() => {
    const loadGames = async () => {
      try {
        const fetchedGames = await fetchGames(patch);
        updateGames(fetchedGames);
        if (!patch) {
          setSearchParams({ patch: fetchedGames[0].patch });
        }
      } catch (error) {
        console.error('Failed to load games:', error);
      }
    }

    loadGames();
  }, []);

  return (
    <>
      <h1>Mortlog V5</h1>
      {
        patch !== 'all'
          ? <h3>{patch}</h3>
          : <h3>All Games</h3>
      }
      {
        games.map((game) => (
          <div>
            <p>Placement: {game.placement}</p>
            {
              game.notes &&
              <p>Notes: {game.notes}</p>
            }
            <p>Units:</p>
            {
              game.unitIds && game.unitIds.length > 0 &&
              <ul>
                {
                  game.unitIds.map((unit, index) => (
                    <li key={index}>{unit}</li>
                  ))
                }
              </ul>
            }
          </div>
        ))
      }
    </>
  )
}

export default App
