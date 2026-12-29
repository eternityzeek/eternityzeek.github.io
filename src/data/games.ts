// One game per line: Name|Release year|Genre
const list = `
007 First Light|2026|Action adventure
A Plague Tale: Innocence|2019|Stealth
Age of Empires III: Definitive Edition|2020|Strategy
Aimlabs|2023|Arcade and casual
Alan Wake|2010|Horror
Alan Wake's American Nightmare|2012|Horror
Alien: Isolation|2014|Horror
Apex Legends|2019|Shooter
Assassin's Creed|2007|Action adventure
Assassin's Creed Black Flag Resynced|2026|Action adventure
Assassin's Creed II|2009|Action adventure
Assassin's Creed III|2012|Action adventure
Assassin's Creed IV: Black Flag|2013|Action adventure
Assassin's Creed Odyssey|2018|Action adventure
Assassin's Creed Origins|2017|Action adventure
Assassin's Creed Rogue|2014|Action adventure
Assassin's Creed Syndicate|2015|Action adventure
Assassin's Creed Unity|2014|Action adventure
Assassin's Creed Valhalla|2020|Action adventure
Assassin's Creed: Brotherhood|2010|Action adventure
Back 4 Blood Beta|2021|Shooter
Batman: Arkham Asylum Game of the Year Edition|2009|Action adventure
Batman: Arkham City - Game of the Year Edition|2011|Action adventure
Batman: Arkham Knight|2015|Action adventure
Batman: Arkham Origins|2013|Action adventure
Battlefield 1|2016|Shooter
Battlefield 1942|2002|Shooter
Battlefield 2|2005|Shooter
Battlefield 2042|2021|Shooter
Battlefield 2142|2006|Shooter
Battlefield 3|2011|Shooter
Battlefield 4|2013|Shooter
Battlefield 6|2025|Shooter
Battlefield Hardline|2015|Shooter
Battlefield V|2018|Shooter
Battlefield: Bad Company|2008|Shooter
Battlefield: Bad Company 2|2010|Shooter
BioShock (2007)|2007|Shooter
BioShock 2|2010|Shooter
BioShock 2 Remastered|2016|Shooter
BioShock Infinite|2013|Shooter
BioShock Remastered|2016|Shooter
Black Myth: Wukong|2024|Action adventure
Borderlands|2009|Shooter
Borderlands 2|2012|Shooter
Borderlands 3|2019|Shooter
Borderlands 4|2025|Shooter
Brawlhalla|2017|Fighting
Call of Duty|2003|Shooter
Call of Duty 2|2005|Shooter
Call of Duty 3|2006|Shooter
Call of Duty 4: Modern Warfare|2007|Shooter
Call of Duty: Advanced Warfare|2014|Shooter
Call of Duty: Black Ops|2010|Shooter
Call of Duty: Black Ops 4|2018|Shooter
Call of Duty: Black Ops Cold War|2020|Shooter
Call of Duty: Black Ops II|2012|Shooter
Call of Duty: Black Ops III|2015|Shooter
Call of Duty: Ghosts|2013|Shooter
Call of Duty: Infinite Warfare|2016|Shooter
Call of Duty: Modern Warfare|2019|Shooter
Call of Duty: Modern Warfare 2|2009|Shooter
Call of Duty: Modern Warfare 3|2011|Shooter
Call of Duty: Modern Warfare 4|2026|Shooter
Call of Duty: Modern Warfare II|2022|Shooter
Call of Duty: Modern Warfare III|2023|Shooter
Call of Duty: Modern Warfare Remastered|2016|Shooter
Call of Duty: Warzone|2020|Shooter
Call of Duty: World at War|2008|Shooter
Call of Duty: WWII|2017|Shooter
Control Ultimate Edition|2019|Action adventure
Counter-Strike|2000|Shooter
Counter-Strike 2|2023|Shooter
Counter-Strike: Condition Zero|2004|Shooter
Counter-Strike: Condition Zero Deleted Scenes|2004|Shooter
Counter-Strike: Source|2004|Shooter
CPU Invaders|2018|Arcade and casual
Crysis|2007|Shooter
Crysis 2|2011|Shooter
Crysis 3|2013|Shooter
Cyberpunk 2077|2020|RPG
Days Gone|2019|Action adventure
DCS World Steam Edition|2012|Simulation
Dead by Daylight|2016|Horror
Death Stranding Director's Cut|2021|Action adventure
Deathloop|2021|Shooter
Delta Force|2024|Shooter
Destiny|2014|Shooter
Destiny 2|2017|Shooter
Detroit: Become Human|2018|Story adventure
Deus Ex: Human Revolution - Director's Cut|2011|Stealth
Deus Ex: Mankind Divided|2016|Stealth
Devil May Cry 3: Dante's Awakening|2005|Action adventure
Devil May Cry 4|2008|Action adventure
Devil May Cry 5|2019|Action adventure
DiRT Rally|2015|Racing
Dishonored|2012|Stealth
Dishonored 2|2016|Stealth
Dishonored: Death of the Outsider|2017|Stealth
Dispatch|2025|Story adventure
Doom|1993|Shooter
Doom + Doom II|2024|Shooter
Doom Eternal|2020|Shooter
Doom Resurrection|2009|Shooter
DRAGON BALL FighterZ|2018|Fighting
Dying Light|2015|Survival
Dying Light 2 Stay Human|2022|Survival
EA Sports FC 24|2023|Sports
EA Sports FC 25|2024|Sports
EA Sports FC 26|2025|Sports
EA Sports FC 27|2026|Sports
Elden Ring|2022|RPG
EVERSPACE|2017|Shooter
F1 2018|2018|Racing
Fall Guys|2020|Arcade and casual
Fallout 4|2015|RPG
Fallout 76|2018|RPG
Fallout: New Vegas|2010|RPG
Far Cry|2004|Shooter
Far Cry 2|2008|Shooter
Far Cry 3|2012|Shooter
Far Cry 3: Blood Dragon|2013|Shooter
Far Cry 4|2014|Shooter
Far Cry 5|2018|Shooter
Far Cry New Dawn|2019|Shooter
Far Cry Primal|2016|Shooter
FIFA 14|2013|Sports
FIFA 16|2015|Sports
FIFA 17|2016|Sports
FIFA 18|2017|Sports
FIFA 19|2018|Sports
FIFA 20|2019|Sports
FIFA 2000|1999|Sports
FIFA 2001|2000|Sports
FIFA 21|2020|Sports
FIFA 22|2021|Sports
FIFA 23|2022|Sports
FIFA: Road to World Cup 98|1997|Sports
Five Nights at Freddy's 3|2015|Horror
Five Nights at Freddy's 4|2015|Horror
Fortnite|2017|Shooter
Forza Horizon|2012|Racing
Forza Horizon 2|2014|Racing
Forza Horizon 3|2016|Racing
Forza Horizon 4|2018|Racing
Forza Horizon 5|2021|Racing
Forza Horizon 6|2026|Racing
Gears 5|2019|Shooter
Gears of War 3|2011|Shooter
Gears of War 4|2016|Shooter
Gears of War: Judgment|2013|Shooter
Gears of War: Ultimate Edition|2015|Shooter
GeoGuessr Steam Edition|2021|Arcade and casual
Ghost of Tsushima Director's Cut|2021|Action adventure
God of War|2018|Action adventure
God of War Ragnarök|2022|Action adventure
God of War: Ascension|2013|Action adventure
God of War: Ghost of Sparta|2010|Action adventure
Grand Theft Auto IV|2008|Action adventure
Grand Theft Auto V|2013|Action adventure
Grand Theft Auto V Enhanced|2025|Action adventure
Grand Theft Auto: Chinatown Wars|2009|Action adventure
Grand Theft Auto: Liberty City Stories|2005|Action adventure
Grand Theft Auto: San Andreas|2004|Action adventure
Grand Theft Auto: Vice City|2002|Action adventure
Grand Theft Auto: Vice City Stories|2006|Action adventure
Half-Life|1998|Shooter
Half-Life 2|2004|Shooter
Half-Life: Alyx|2020|Shooter
Halo 2|2004|Shooter
Halo 3|2007|Shooter
Halo 3: ODST|2009|Shooter
Halo 4|2012|Shooter
Halo Infinite|2021|Shooter
Halo Wars|2009|Strategy
Halo: Combat Evolved|2001|Shooter
Halo: Reach|2010|Shooter
Halo: The Master Chief Collection|2014|Shooter
Hitman|2016|Stealth
Hitman 2|2018|Stealth
HITMAN World of Assassination|2021|Stealth
Hogwarts Legacy|2023|RPG
Hollow Knight: Silksong|2025|Platformer
Horizon Zero Dawn|2017|Action adventure
Indiana Jones and the Great Circle|2024|Action adventure
Injustice 2|2017|Fighting
Injustice: Gods Among Us|2013|Fighting
Ironsight|2018|Shooter
It Takes Two|2021|Platformer
Just Cause 3|2015|Action adventure
Just Cause 4|2018|Action adventure
Kingdom Come: Deliverance|2018|RPG
Kingdom Come: Deliverance II|2025|RPG
Left 4 Dead|2008|Shooter
Left 4 Dead 2|2009|Shooter
LEGO Batman 2: DC Super Heroes|2012|Platformer
LEGO Batman 3: Beyond Gotham|2014|Platformer
LEGO Batman: The Videogame|2008|Platformer
Mafia II|2010|Action adventure
Mafia II: Definitive Edition|2020|Action adventure
Mafia III|2016|Action adventure
Mafia III: Definitive Edition|2020|Action adventure
Mafia: Definitive Edition|2020|Action adventure
Mafia: The Old Country|2025|Action adventure
Marvel Rivals|2024|Shooter
Marvel's Spider-Man|2018|Action adventure
Marvel's Spider-Man 2|2023|Action adventure
Marvel's Spider-Man: Miles Morales|2020|Action adventure
Mass Effect|2007|RPG
Mass Effect 2|2010|RPG
Mass Effect 3|2012|RPG
Mass Effect Legendary Edition|2021|RPG
Mass Effect: Andromeda|2017|RPG
Max Payne|2001|Shooter
Max Payne 2: The Fall of Max Payne|2003|Shooter
Max Payne 3|2012|Shooter
MechDefender|2019|Strategy
Metal Gear Rising: Revengeance|2013|Action adventure
Metal Gear Solid 2: Sons of Liberty|2001|Stealth
Metal Gear Solid V: Ground Zeroes|2014|Stealth
Metal Gear Solid V: The Phantom Pain|2015|Stealth
Metal Gear Survive|2018|Survival
Metro 2033 Redux|2014|Shooter
Metro Exodus|2019|Shooter
Metro Exodus Enhanced Edition|2021|Shooter
Mirror's Edge|2008|Platformer
Mirror's Edge Catalyst|2016|Platformer
Need for Speed|2015|Racing
Need for Speed Heat|2019|Racing
Need for Speed Payback|2017|Racing
Need for Speed: Carbon|2006|Racing
Need for Speed: Hot Pursuit|2010|Racing
Need for Speed: Most Wanted|2005|Racing
Need for Speed: Most Wanted|2012|Racing
Need for Speed: Underground|2003|Racing
Need for Speed: Underground 2|2004|Racing
Next Up Hero|2018|Arcade and casual
No Man's Sky|2016|Survival
Overwatch|2016|Shooter
Overwatch 2|2022|Shooter
Paladins|2018|Shooter
Path of Exile|2013|RPG
PAYDAY 2|2013|Shooter
PC Building Simulator|2019|Simulation
Pixel Car|2020|Racing
Plague Inc: Evolved|2014|Simulation
Portal 2|2011|Arcade and casual
Prince of Persia: The Sands of Time|2003|Action adventure
Prince of Persia: Warrior Within|2004|Action adventure
Prototype|2009|Action adventure
Prototype 2|2012|Action adventure
PUBG: BATTLEGROUNDS|2017|Shooter
Red Dead Redemption 2|2018|Action adventure
Resident Evil|2002|Horror
Resident Evil 2|2019|Horror
Resident Evil 3|2020|Horror
Resident Evil 4|2005|Horror
Resident Evil 4|2023|Horror
Resident Evil 5|2009|Horror
Resident Evil 6|2012|Horror
Resident Evil Village|2021|Horror
Rise of the Tomb Raider: 20 Year Celebration|2015|Action adventure
Rust|2018|Survival
Saints Row|2022|Action adventure
Saints Row: The Third Remastered|2020|Action adventure
Sea of Thieves|2018|Survival
Shadow of the Tomb Raider: Definitive Edition|2018|Action adventure
Sherlock Holmes Chapter One|2021|Story adventure
Sherlock Holmes: The Devil's Daughter|2016|Story adventure
Skull and Bones|2024|Simulation
Sleeping Dogs: Definitive Edition|2014|Action adventure
Sniper Elite|2005|Stealth
Sniper Elite 3|2014|Stealth
Sniper Elite 4|2017|Stealth
Sniper Elite V2|2012|Stealth
Sniper Elite V2 Remastered|2019|Stealth
Sniper Ghost Warrior Contracts|2019|Stealth
Sniper Ghost Warrior Contracts 2|2021|Stealth
Sonic Mania|2017|Platformer
Split Fiction|2025|Platformer
Splitgate|2019|Shooter
Star Wars Battlefront|2015|Shooter
Star Wars Battlefront II|2017|Shooter
Star Wars Jedi: Fallen Order|2019|Action adventure
Star Wars Jedi: Survivor|2023|Action adventure
Star Wars Outlaws|2024|Action adventure
Star Wars: Squadrons|2020|Simulation
Stray|2022|Survival
Subnautica|2018|Survival
Subnautica: Below Zero|2021|Survival
Tank Destroyer|2018|Strategy
Telltale Batman Season 1|2016|Story adventure
Telltale Batman Season 2|2017|Story adventure
The Crew 2|2018|Racing
The Elder Scrolls V: Skyrim|2011|RPG
The Sinking City Remastered|2025|Horror
The Witcher|2007|RPG
The Witcher 2: Assassins of Kings|2011|RPG
The Witcher 3: Wild Hunt|2015|RPG
The Witcher 3: Wild Hunt - Remastered|2022|RPG
theHunter: Call of the Wild|2017|Simulation
Titanfall|2014|Shooter
Titanfall 2|2016|Shooter
Tom Clancy's Rainbow Six Siege|2015|Shooter
Tom Clancy's The Division|2016|Shooter
Tom Clancy's The Division 2|2019|Shooter
Tomb Raider Game of the Year Edition|2013|Action adventure
Tomb Raider I-III Remastered Starring Lara Croft|2024|Action adventure
Uncharted 4: A Thief's End|2016|Action adventure
Uncharted: The Lost Legacy|2017|Action adventure
Valorant|2020|Shooter
War Thunder|2013|Simulation
Warhammer 40K: Speed Freeks|2024|Simulation
Watch Dogs|2014|Action adventure
Watch Dogs 2|2016|Action adventure
Watch Dogs: Legion|2020|Action adventure
We Happy Few|2018|Survival
Wolfenstein II: The New Colossus|2017|Shooter
Wolfenstein: The New Order|2014|Shooter
Wolfenstein: The Old Blood|2015|Shooter
Wolfenstein: Youngblood|2019|Shooter
World War Z|2019|Shooter
WWE 2K23|2023|Fighting
WWE 2K25|2025|Fighting
WWE 2K26|2026|Fighting
`

const clean = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// "Far Cry 3: Blood Dragon" becomes "far-cry-3-blood-dragon"
const toFileName = (name: string) =>
  clean(name).toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const seriesNames = [
  "Assassin's Creed", 'Batman', 'Battlefield', 'BioShock', 'Borderlands', 'Call of Duty',
  'Counter-Strike', 'Crysis', 'Far Cry', 'FIFA', 'EA Sports FC', 'Forza', 'Gears',
  'God of War', 'Grand Theft Auto', 'Halo', 'Hitman', 'Mafia', 'Mass Effect',
  'Metal Gear', 'Need for Speed', 'Resident Evil', 'Sniper', 'Star Wars',
  'Tomb Raider', 'The Witcher', 'WWE',
]

const rows = list.trim().split('\n').map((line) => line.split('|'))

export const games = rows.map(([name, year, genre]) => {
  const slug = toFileName(name)
  // Two games with the same name get the year added to the logo file name
  const shared = rows.filter(([other]) => toFileName(other) === slug).length > 1

  return {
    id: `${name}-${year}`,
    name,
    year: Number(year),
    genre,
    series: seriesNames.find((series) => name.toLowerCase().includes(series.toLowerCase())),
    esports: ['Call of Duty 4: Modern Warfare', "Tom Clancy's Rainbow Six Siege"].includes(name),
    logo: `games/${shared ? `${slug}-${year}` : slug}`,
  }
})
