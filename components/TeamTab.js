const MEMBERS = [
  'Shaka Pratama Ichsan',
  'Muhammad Haikel Nur Kamil Putra Mulyana',
  'Muhammad Fadhlan Syauqi',
  'Syifa Kurnia Wijaya',
];

export default function TeamTab() {
  return (
    <section className="panel team">
      <h2>Team Member</h2>
      <ol className="team-list">
        {MEMBERS.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ol>
    </section>
  );
}
