
const team = {
  _players: [
    {firstName: 'Pieter',
    lastName: 'Ueckermann',
    age: 20},
    {firstName: 'Jan',
    lastName: 'Van Breda',
    age: 22},
    {firstName: 'Eben',
    lastName: 'Viviers',
    age: 13} 
  ], 
  _games: [
    {opponent: 'Red United',
    teamPoints: 5,
    opponentPoints: 3},
    {
    opponent: 'Yellow United',
    teamPoints: 7,
    opponentPoints: 4},
    {
    opponent: 'Brick United',
    teamPoints: 9,
    opponentPoints: 2}
  ],
  get getPlayers () {
  return this._players; 
},
  get getGames () {
  return this._games; 
},
 addPlayer(newFirstName, newLastName, newAge) {
  const player = {
    firstName: newFirstName, 
    lastName: newLastName,
    age: newAge
  }
  this._players.push(player); 
 },
  addGames(opponent, teamPoints, opponentPoints) {
  const games = {
    opponent: opponent, 
    teamPoints: teamPoints,
    opponentPoints: opponentPoints
  }
  this._games.push(games); 
 }
}
team.addPlayer('Bugs', 'Bunny', 76); 
console.log(team.getPlayers);
team.addGames('Titans', 100, 98); 
console.log(team.getGames);
