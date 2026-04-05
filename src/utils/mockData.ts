export interface Player {
  id: string;
  name: string;
  totalBalls: number;
  dotBalls: number;
  dotBallPercentage: number;
  role: 'batter' | 'bowler';
  imageUrl: string;
}

export const mockPlayers: Player[] = [
  {
    id: '1',
    name: 'Jasprit Bumrah',
    totalBalls: 18542, 
    dotBalls: 11245,
    dotBallPercentage: 60.6,
    role: 'bowler',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322610.png',
  },
  {
    id: '2',
    name: 'Rashid Khan',
    totalBalls: 22450,
    dotBalls: 10820,
    dotBallPercentage: 48.2,
    role: 'bowler',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322697.png',
  },
  {
    id: '3',
    name: 'Virat Kohli',
    totalBalls: 42150, 
    dotBalls: 18450,
    dotBallPercentage: 43.8,
    role: 'batter',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322688.png',
  },
  {
    id: '4',
    name: 'Kane Williamson',
    totalBalls: 35240,
    dotBalls: 16120,
    dotBallPercentage: 45.7,
    role: 'batter',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322616.png',
  },
  {
    id: '5',
    name: 'Mitchell Starc',
    totalBalls: 24150,
    dotBalls: 13540,
    dotBallPercentage: 56.1,
    role: 'bowler',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322612.png',
  },
  {
    id: '6',
    name: 'Pat Cummins',
    totalBalls: 20120,
    dotBalls: 12150,
    dotBallPercentage: 60.4,
    role: 'bowler',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322611.png',
  },
  {
    id: '7',
    name: 'Babar Azam',
    totalBalls: 28450,
    dotBalls: 12450,
    dotBallPercentage: 43.7,
    role: 'batter',
    imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322615.png',
  },
];
