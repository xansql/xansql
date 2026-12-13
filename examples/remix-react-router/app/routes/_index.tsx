import { useEffect, useState } from "react";
import { TicketModel } from "../../xansql/main/index";

export default function Index() {
  const [tickets, setTickets] = useState<Array<{ id: number; subject: string; status: string }>>([]);
  const [subject, setSubject] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    TicketModel.find({
      order: { id: "desc" },
      realtime: {
        bucket: "tickets-board",
        signal: controller.signal,
        onUpdate: (rows) => {
          if (!controller.signal.aborted) setTickets(rows as typeof tickets);
        },
      },
    }).then((initial) => {
      if (!controller.signal.aborted) setTickets(initial as typeof tickets);
    });
    return () => controller.abort();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim()) return;
    await TicketModel.create({ data: { subject } });
    setSubject("");
  }

  return (
    <main>
      <h1>Remix / React Router v7 + Xansql</h1>
      <form onSubmit={submit}>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Ticket subject" />
        <button type="submit">Create Ticket</button>
      </form>
      <ul>
        {tickets.map((t) => (
          <li key={t.id}>
            [{t.status}] {t.subject}
          </li>
        ))}
      </ul>
    </main>
  );
}
