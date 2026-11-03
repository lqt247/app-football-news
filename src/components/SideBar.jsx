import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { fmtViews } from '../utils/format';

// Dải kết quả các trận gần đây (cuộn ngang)
export function ResultsStrip() {
  const results = useSelector((s) => s.sidebar.results);
  return (
    <section className="strip" aria-label="Kết quả gần đây">
      {results.map((m, i) => (
        <div className="res" key={i}>
          <div className="res-h">
            <span>{m.round}</span>
          </div>
          <div className="res-r">
            <span>{m.h}</span>
            <b className={m.hs > m.as ? 'w' : ''}>{m.hs}</b>
          </div>
          <div className="res-r">
            <span>{m.a}</span>
            <b className={m.as > m.hs ? 'w' : ''}>{m.as}</b>
          </div>
        </div>
      ))}
    </section>
  );
}

// Cột bên: bảng xếp hạng + đọc nhiều
export function Sidebar() {
  const { standings, popular } = useSelector((s) => s.sidebar);
  return (
    <aside className="side" aria-label="Bảng xếp hạng và đọc nhiều">
      <section className="panel">
        <h3>Bảng xếp hạng</h3>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Đội</th>
                <th>Tr</th>
                <th>HS</th>
                <th>Đ</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((s, i) => (
                <tr key={s.t} className={i === 0 ? 'lead' : ''}>
                  <td>{i + 1}</td>
                  <td>{s.t}</td>
                  <td>{s.p}</td>
                  <td>
                    {s.gd > 0 ? '+' : ''}
                    {s.gd}
                  </td>
                  <td>{s.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <h3>Đọc nhiều</h3>
        <ol className="pop">
          {popular.map((a, i) => (
            <li key={a.id}>
              <span className="rk" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <Link to={`/bai-viet/${a.id}`}>{a.title}</Link>
                <small>{fmtViews(a.views)} lượt xem</small>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}
