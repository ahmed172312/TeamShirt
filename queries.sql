select player_name, position, jersey_number, week, headshot_url, 
case
    when position = 'QB' then 'Offense'
    when position = 'RB' then 'Offense'
    when position = 'WR' then 'Offense'
    when position = 'TE' then 'Offense'
    when position = 'K' then 'Special Teams'
    when position = 'OL' then 'Offense'
    when position = 'P' then 'Special Teams'
    when position = 'LS' then 'Special Teams'
    when position = 'DL' then 'Defense'
    when position = 'LB' then 'Defense'
    when position = 'DB' then 'Defense'
end as team_side
from roster;

SELECT 
  player_name, 
  position, 
  CAST(jersey_number AS INTEGER) AS jersey_number, 
  CAST(week AS INTEGER) AS week, 
  headshot_url, 
  CASE
    WHEN position = 'QB' THEN 'Offense'
    WHEN position = 'RB' THEN 'Offense'
    WHEN position = 'WR' THEN 'Offense'
    WHEN position = 'TE' THEN 'Offense'
    WHEN position = 'K' THEN 'Special Teams'
    WHEN position = 'OL' THEN 'Offense'
    WHEN position = 'P' THEN 'Special Teams'
    WHEN position = 'LS' THEN 'Special Teams'
    WHEN position = 'DL' THEN 'Defense'
    WHEN position = 'LB' THEN 'Defense'
    WHEN position = 'DB' THEN 'Defense'
  END AS team_side
FROM roster;



select distinct position
from roster;