import { Component , inject, signal } from '@angular/core';
import { HoennLeaderService } from '../hoenn-leader-service';
@Component({
  selector: 'app-hoenn-gym-leader',
  imports: [],
  templateUrl: './hoenn-gym-leader.html',
  styleUrl: './hoenn-gym-leader.css',
})
export class HoennGymLeader {
  hoennleader = inject(HoennGymLeader);

  gymLeaderH = signal([
    {
      name: 'Roxanne',
      town: 'Rustboro City',
      specialty: 'Rock',
      badge: 'Stone Badge',
      pokemonTeam: ['Geodude', 'Nosepass']
    },
    {
      name: 'Brawly',
      town: 'Dewford Town',
      specialty: 'Fighting',
      badge: 'Knuckle Badge',
      pokemonTeam: ['Machop', 'Makuhita']
    },
    {
      name: 'Wattson',
      town: 'Mauville City',
      specialty: 'Electric',
      badge: 'Dynamo Badge',
      pokemonTeam: ['Voltorb', 'Electrike', 'Magneton']
    },
    {
      name: 'Flannery',
      town: 'Lavaridge Town',
      specialty: 'Fire',
      badge: 'Heat Badge',
      pokemonTeam: ['Slugma', 'Numel', 'Torkoal']
    },
    {
      name: 'Norman',
      town: 'Petalburg City',
      specialty: 'Normal',
      badge: 'Balance Badge',
      pokemonTeam: ['Slaking', 'Vigoroth', 'Slaking']
    },
    {
      name: 'Winona',
      town: 'Fortree City',
      specialty: 'Flying',
      badge: 'Feather Badge',
      pokemonTeam: ['Swellow', 'Pelipper', 'Skarmory', 'Altaria']
    },
    {
      name: 'Tate & Liza',
      town: 'Mossdeep City',
      specialty: 'Psychic',
      badge: 'Mind Badge',
      pokemonTeam: ['Solrock', 'Lunatone']
    },
    {
      name: 'Wallace / Juan',
      town: 'Sootopolis City',
      specialty: 'Water',
      badge: 'Rain Badge',
      pokemonTeam: ['Luvdisc', 'Sealeo', 'Whiscash', 'Crawdaunt', 'Milotic']
    }
  ])
}
