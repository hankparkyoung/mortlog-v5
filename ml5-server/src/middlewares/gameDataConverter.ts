const gameDbToApp = (game: Record<string, string>) => {
  return Object.keys(game).reduce((result: Record<string, string>, gameKey) => {
    const newKey = gameKey.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
    result[newKey] = game[gameKey]!;
    return result;
  }, {} as Record<string, string>);
}