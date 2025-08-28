// Load and parse CSV, then render UI
fetch('Rosterinfo.csv')
  .then(response => response.text())
  .then(csvText => {
    const data = parseCSV(csvText);
    window.rosterData = data;
    populateWeekSelect(data);
    renderRosterForWeek(getSelectedWeek());
    document.getElementById('week-select').addEventListener('change', () => {
      renderRosterForWeek(getSelectedWeek());
    });
  });

function parseCSV(csv) {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',');
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj = {};
    headers.forEach((h, i) => obj[h.trim()] = values[i] ? values[i].trim() : '');
    return obj;
  });
}

function populateWeekSelect(data) {
  const weekSet = new Set(data.map(row => row.week));
  const weeks = Array.from(weekSet).filter(Boolean).sort((a, b) => Number(a) - Number(b));
  const select = document.getElementById('week-select');
  weeks.forEach(week => {
    const option = document.createElement('option');
    option.value = week;
    option.textContent = `Week ${week}`;
    select.appendChild(option);
  });
}

function getSelectedWeek() {
  return document.getElementById('week-select').value;
}

function renderRosterForWeek(week) {
  const data = window.rosterData.filter(row => row.week === week);
  const sections = {
    'Offense': ['QB','RB','WR','TE','OL'],
    'Defense': ['DL','LB','DB'],
    'Special Teams': ['K','P','LS']
  };
  const container = document.getElementById('roster-container');
  container.innerHTML = '';
  Object.entries(sections).forEach(([side, positions]) => {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'section';
    const h2 = document.createElement('h2');
    h2.textContent = side;
    sectionDiv.appendChild(h2);
    positions.forEach(pos => {
      const players = data.filter(row => row.position === pos);
      if (players.length) {
        const posDiv = document.createElement('div');
        posDiv.className = 'position-group';
        const h3 = document.createElement('h3');
        h3.textContent = pos;
        posDiv.appendChild(h3);
        const playersDiv = document.createElement('div');
        playersDiv.className = 'players';
        players.forEach(player => {
          const card = document.createElement('div');
          card.className = 'player-card';
          const img = document.createElement('img');
          img.src = player.headshot_url || 'https://via.placeholder.com/80';
          img.alt = player.player_name;
          card.appendChild(img);
          const name = document.createElement('div');
          name.className = 'name';
          name.textContent = player.player_name;
          card.appendChild(name);
          const posDiv2 = document.createElement('div');
          posDiv2.className = 'position';
          posDiv2.textContent = player.position;
          card.appendChild(posDiv2);
          const jersey = document.createElement('div');
          jersey.className = 'jersey';
          jersey.textContent = `#${parseInt(player.jersey_number) || ''}`;
          card.appendChild(jersey);
          playersDiv.appendChild(card);
        });
        posDiv.appendChild(playersDiv);
        sectionDiv.appendChild(posDiv);
      }
    });
    container.appendChild(sectionDiv);
  });
}
