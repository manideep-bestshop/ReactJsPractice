import './member.css'
export function Member({Name,City}
)
{
  //  const{Name,City}=values;
// const memberName=values.Name;
// const memberCity=values.City;

return (
<div className="memberCard">
    <h2>{Name}</h2>
    <p>{City}</p>
</div>
);
}