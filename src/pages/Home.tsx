import { NEWS, type NewsItem } from "../data/new";

function Thumb() {
  return <div className="ratio ratio-16x9 bg-success-subtle" />;
}

function NewsCard({ item }: { item: NewsItem }){
  return (
    <div className="news-card card h-100 border-0 shadow-sm overflow-hidden">
      <Thumb />
      <div className="card-body">
        <div className="kick mb-1">{item.category}</div>
        <h3 className="h5 card-title">{item.title}</h3>
        <small className="text-secondary">
          {item.author} · {item.time}
        </small>
      </div>
    </div>
  );
}

export default function Home() {
  const hero = NEWS[0];          
  const grid = NEWS.slice(1);   
  const side = NEWS.slice(0, 5);

  return (
    <div className="container py-4">
      <div className="row g-4">

        <div className="col-lg-8">
          <div className="news-card card border-0 shadow-sm overflow-hidden mb-4">
            <Thumb />
            <div className="card-body p-4">
              <div className="kick mb-2">Mới nhất</div>
              <h1 className="display-6 mb-2">{hero.title}</h1>
              <p className="text-secondary mb-2">{hero.summary}</p>
              <small className="text-secondary">
                {hero.author} · {hero.time}
              </small>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-sm-2 g-4">
            {grid.map((n) => (
              <div className="col" key={n.id}>
                <NewsCard item={n} />
              </div>
            ))}
          </div>
        </div>


        <aside className="col-lg-4">
          <section className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h4 mb-2">Đọc nhiều</h2>
              <ol className="list-unstyled mb-0">
                {side.map((n, i) => (
                  <li key={n.id} className={`d-flex gap-3 py-3 ${i > 0 ? "border-top" : ""}`}>
                    <span className="rank" aria-hidden="true">{i + 1}</span>
                    <div>
                      <div className="fw-semibold">{n.title}</div>
                      <small className="text-secondary">{n.time}</small>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}