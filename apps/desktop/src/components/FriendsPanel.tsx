import { useEffect, useRef, useState } from "react";
import { TitleAura, TitleTag } from "./titles/Titles";
import { menuProps, type MenuItem } from "./ContextMenu";
import { UserRound } from "lucide-react";
import { ArrowLeft, Ban, Check, ChevronRight, Copy, Flag, MessageCircle, Send, Swords, UserMinus, UserPlus, X } from "lucide-react";
import { copyTextUniversal } from "../bridge/clipboard";
import {
  acceptFriend,
  addFriend,
  blockPlayer,
  fetchMessages,
  removeFriend,
  reportMessage,
  seenAgo,
  sendMessage,
  unblockPlayer,
  type ChatMessage,
  type SocialFriend,
  type SocialPerson,
  type SocialState,
} from "../bridge/social";
import type { BotInvite } from "@gambitlab/protocol";
import { BotChallenge } from "./bots/BotChallenge";
import { Avatar, Btn, INPUT } from "./ui";

const STATUS = {
  online: { dot: "bg-emerald-400", label: "En ligne" },
  playing: { dot: "bg-amber-400", label: "En partie" },
  offline: { dot: "bg-zinc-600", label: "" },
} as const;

function Person({
  p,
  children,
  sub,
  onProfile,
  menu,
}: {
  p: SocialPerson;
  children?: React.ReactNode;
  sub?: React.ReactNode;
  onProfile?: () => void;
  /** Right click / long press menu */
  menu?: () => MenuItem[];
}) {
  return (
    <div className="flex items-center gap-3 py-2" {...(menu ? menuProps(menu) : {})}>
      {onProfile ? (
        <button type="button" title={`Voir le profil de ${p.name}`} onClick={onProfile} className="rounded-xl hover:ring-2 hover:ring-white/30">
          <TitleAura id={p.title} small>
            <Avatar avatar={p.avatar} color={p.color} photo={p.photo} size="w-9 h-9" />
          </TitleAura>
        </button>
      ) : (
        <TitleAura id={p.title} small>
          <Avatar avatar={p.avatar} color={p.color} photo={p.photo} size="w-9 h-9" />
        </TitleAura>
      )}
      <div className="min-w-0 flex-1">
        {onProfile ? (
          <button type="button" onClick={onProfile} className="block max-w-full text-left text-sm font-semibold text-white truncate hover:underline underline-offset-4">
            {p.name}
            {p.tag && <span className="font-normal text-zinc-500">#{p.tag}</span>}
          </button>
        ) : (
          <p className="text-sm font-semibold text-white truncate">
            {p.name}
            {p.tag && <span className="font-normal text-zinc-500">#{p.tag}</span>}
          </p>
        )}
        {p.title && <TitleTag id={p.title} className="text-[11px] block" />}
        {sub && <p className="text-xs text-zinc-400 truncate">{sub}</p>}
      </div>
      <div className="flex items-center gap-1 shrink-0">{children}</div>
    </div>
  );
}

const iconBtn = "p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-40";

/** One conversation, refreshed every few seconds while open. */
function Chat({
  serverUrl,
  friend,
  onBack,
  onBlock,
  onInvite,
  onProfile,
  onAnswer,
}: {
  serverUrl: string;
  friend: SocialFriend;
  onBack: () => void;
  onBlock: () => void;
  onInvite: () => void;
  onProfile?: () => void;
  /** Join (true) or decline (false) an invite from the conversation */
  onAnswer: (invite: { id: string; roomCode: string }, join: boolean) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reported, setReported] = useState<Set<number>>(new Set());
  const bottom = useRef<HTMLDivElement | null>(null);
  const lastId = useRef(0);

  useEffect(() => {
    let stop = false;
    lastId.current = 0;
    setMessages([]);
    const load = async () => {
      try {
        const fresh = await fetchMessages(serverUrl, friend.id, lastId.current);
        if (stop || !fresh.length) return;
        lastId.current = fresh[fresh.length - 1]!.id;
        setMessages((m) => [...m, ...fresh]);
      } catch (err) {
        if (!stop) setError(err instanceof Error ? err.message : String(err));
      }
    };
    void load();
    const id = setInterval(() => void load(), 3000);
    return () => {
      stop = true;
      clearInterval(id);
    };
  }, [serverUrl, friend.id]);

  // Braces: scrollIntoView now returns a promise in Chrome, which React would take for a cleanup
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [messages.length]);

  const send = async () => {
    const t = text.trim();
    if (!t) return;
    setText("");
    try {
      const { id } = await sendMessage(serverUrl, friend.id, t);
      lastId.current = Math.max(lastId.current, id);
      setMessages((m) => [...m, { id, mine: true, text: t.slice(0, 500), at: Date.now(), read: false }]);
    } catch (err) {
      setText(t);
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex items-center gap-2 pb-3 border-b border-white/10">
        <button type="button" title="Retour à la liste" className={iconBtn} onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button type="button" title={`Voir le profil de ${friend.name}`} onClick={onProfile} className="rounded-xl hover:ring-2 hover:ring-white/30">
          <TitleAura id={friend.title} small>
            <Avatar avatar={friend.avatar} color={friend.color} photo={friend.photo} size="w-8 h-8" />
          </TitleAura>
        </button>
        <div className="min-w-0 flex-1">
          <button type="button" onClick={onProfile} className="block max-w-full text-left text-sm font-semibold text-white truncate hover:underline underline-offset-4">
            {friend.name}
          </button>
          {friend.title && <TitleTag id={friend.title} className="text-[11px] block" />}
          <p className="text-xs text-zinc-400">{STATUS[friend.status].label || seenAgo(friend.lastSeen)}</p>
        </div>
        <button type="button" title="L'inviter à une partie" className={iconBtn} onClick={onInvite}>
          <Swords className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Bloquer"
          className={iconBtn}
          onClick={() => window.confirm(`Bloquer ${friend.name} ? Il ne pourra plus t'écrire ni t'inviter.`) && onBlock()}
        >
          <Ban className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto py-3 space-y-2">
        {messages.length === 0 && <p className="text-sm text-zinc-500 text-center mt-6">Écris le premier message.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"} group`}>
            <div
              className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap break-words ${
                m.mine ? "bg-amber-500 text-white rounded-br-md" : "bg-zinc-800 text-zinc-100 rounded-bl-md"
              }`}
            >
              {m.invite ? (
                <span className="block space-y-1.5">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Swords className="w-4 h-4" /> {m.mine ? "Tu l'as invité" : "Invitation à jouer"}
                  </span>
                  <span className="block text-xs opacity-80">
                    Salle {m.invite.roomCode}
                    {m.invite.modeName ? ` · ${m.invite.modeName}` : ""}
                  </span>
                  {!m.mine && m.invite.valid && m.invite.inviteId ? (
                    <span className="flex gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMessages((list) => list.map((x) => (x.id === m.id && x.invite ? { ...x, invite: { ...x.invite, valid: false } } : x)));
                          onAnswer({ id: m.invite!.inviteId!, roomCode: m.invite!.roomCode }, true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-500 text-white text-xs font-bold hover:bg-amber-600"
                      >
                        Rejoindre
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMessages((list) => list.map((x) => (x.id === m.id && x.invite ? { ...x, invite: { ...x.invite, valid: false } } : x)));
                          onAnswer({ id: m.invite!.inviteId!, roomCode: m.invite!.roomCode }, false);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-zinc-700 text-zinc-100 text-xs hover:bg-zinc-600"
                      >
                        Refuser
                      </button>
                    </span>
                  ) : (
                    <span className="block text-[11px] opacity-70">{m.invite.valid ? "En attente de réponse" : "Plus valable"}</span>
                  )}
                </span>
              ) : (
                m.text
              )}
              <span className={`block text-[10px] mt-0.5 ${m.mine ? "text-zinc-800" : "text-zinc-500"}`}>
                {new Date(m.at).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
            {!m.mine && (
              <button
                type="button"
                title={reported.has(m.id) ? "Signalé" : "Signaler ce message"}
                disabled={reported.has(m.id)}
                className="self-center ml-1 p-1 text-zinc-500 hover:text-red-300 opacity-0 [@media(hover:none)]:opacity-100 group-hover:opacity-100 focus:opacity-100 disabled:opacity-100 disabled:text-red-400"
                onClick={() => {
                  if (!window.confirm("Signaler ce message à l'administrateur ?")) return;
                  void reportMessage(serverUrl, m.id).then(() => setReported((s) => new Set(s).add(m.id)));
                }}
              >
                <Flag className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
        <div ref={bottom} />
      </div>
      {error && <p className="text-xs text-red-300 pb-2">{error}</p>}
      <form
        className="flex gap-2 pt-3 border-t border-white/10"
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <input className={INPUT} maxLength={500} placeholder={`Message à ${friend.name}`} value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" title="Envoyer" disabled={!text.trim()} className="px-3 rounded-xl bg-amber-500 text-white disabled:opacity-40">
          <Send className="w-4 h-4" />
        </button>
      </form>
      <p className="text-[11px] text-zinc-500 pt-2">Messages gardés 30 jours. Un message signalé est lu par l'administrateur.</p>
    </div>
  );
}

/**
 * Side panel: friend code, requests, friends with presence, conversations. Signed out, it
 * explains what an account brings and offers to create one.
 */
export function FriendsPanel({
  serverUrl,
  signedIn,
  state,
  onState,
  onClose,
  onSignIn,
  onInvite,
  openChat,
  onProfile,
  onAnswerInvite,
  onBot,
  botError,
  inGame,
  docked = false,
}: {
  /** Answers the bot a friend sent */
  onBot: (i: BotInvite, play: boolean) => void;
  botError: string | null;
  inGame: boolean;
  /** Beside the page (wide screens) instead of over it */
  docked?: boolean;
  /** Join (true) or decline (false) a friend's invite */
  onAnswerInvite: (invite: { id: string; roomCode: string }, join: boolean) => void;
  /** Opens a friend's profile */
  onProfile?: (f: SocialFriend) => void;
  /** Opens straight on this friend's conversation */
  openChat?: string | null;
  serverUrl: string;
  signedIn: boolean;
  state: SocialState | null;
  onState: (s: SocialState) => void;
  onClose: () => void;
  onSignIn: () => void;
  /** Creates a room with the friend card's rules and invites this friend */
  onInvite: (f: SocialFriend) => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [chatWith, setChatWith] = useState<string | null>(openChat ?? null);
  const [showBlocked, setShowBlocked] = useState(false);
  const friend = state?.friends.find((f) => f.id === chatWith) ?? null;

  const act = async (action: () => Promise<SocialState>) => {
    setError(null);
    try {
      onState(await action());
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div
      className={docked ? "contents" : "fixed inset-0 z-40 flex justify-end"}
      {...(docked ? {} : { role: "dialog", "aria-modal": true })}
      aria-label="Amis"
    >
      {!docked && <button type="button" aria-label="Fermer" className="absolute inset-0 bg-black/50" onClick={onClose} />}
      <aside
        aria-label="Amis"
        className={`${docked ? "w-[24rem] shrink-0 animate-[fadeIn_150ms_ease-out]" : "relative w-full sm:w-[24rem] shadow-2xl"} h-full bg-zinc-900 border-l border-white/10 p-4 flex flex-col`}
      >
        {friend ? (
          <Chat
            serverUrl={serverUrl}
            friend={friend}
            onBack={() => setChatWith(null)}
            onInvite={() => onInvite(friend)}
            onProfile={onProfile ? () => onProfile(friend) : undefined}
            onAnswer={onAnswerInvite}
            onBlock={() => {
              setChatWith(null);
              void act(() => blockPlayer(serverUrl, friend.id));
            }}
          />
        ) : (
          <>
            <div className="flex items-center justify-between pb-3">
              <h2 className="font-display text-2xl text-white">Amis</h2>
              <button type="button" title={docked ? "Replier le panneau" : "Fermer"} className={iconBtn} onClick={onClose}>
                {docked ? <ChevronRight className="w-4 h-4" /> : <X className="w-4 h-4" />}
              </button>
            </div>
            {!signedIn ? (
              <div className="space-y-3">
                <p className="text-sm text-zinc-300">
                  Avec un compte GambitLab (gratuit, sans mot de passe), ajoute tes amis, vois qui est en ligne, discute
                  et invite-les à jouer en un clic.
                </p>
                <Btn kind="primary" className="w-full" onClick={onSignIn}>
                  Créer mon compte
                </Btn>
              </div>
            ) : !state ? (
              <p className="text-sm text-zinc-400">Chargement...</p>
            ) : (
              <div className="flex-1 min-h-0 overflow-y-auto space-y-5 -mx-3 px-3">
                <section className="space-y-2">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">Pour t'ajouter</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-amber-400 break-all">{state.handle ?? state.friendCode}</span>
                    <button
                      type="button"
                      title="Copier"
                      className={iconBtn}
                      onClick={() =>
                        void copyTextUniversal(state.handle ?? state.friendCode).then((ok) => {
                          setCopied(ok);
                          setTimeout(() => setCopied(false), 2000);
                        })
                      }
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-zinc-500">
                    Donne ton pseudo avec son numéro à un ami : personne ne peut te trouver sans le numéro.
                    {state.handle && <> Ton ancien code ami marche encore : <span className="font-mono">{state.friendCode}</span>.</>}
                  </p>
                  <form
                    className="flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (code.trim()) void act(() => addFriend(serverUrl, code)).then(() => setCode(""));
                    }}
                  >
                    <input className={INPUT} maxLength={32} placeholder="Pseudo#1234 de ton ami" value={code} onChange={(e) => setCode(e.target.value)} />
                    <Btn onClick={() => code.trim() && void act(() => addFriend(serverUrl, code)).then(() => setCode(""))}>
                      <UserPlus className="w-4 h-4" />
                    </Btn>
                  </form>
                  {error && <p className="text-sm text-red-300">{error}</p>}
                </section>

                {!!state.botInvites?.length && (
                  <section className="space-y-2">
                    <p className="text-xs uppercase tracking-wide text-zinc-500">Défis reçus</p>
                    {state.botInvites.map((i) => (
                      <BotChallenge key={i.id} invite={i} onAnswer={(play) => onBot(i, play)} busy={inGame} error={botError} className="bg-zinc-950/60" />
                    ))}
                  </section>
                )}

                {state.incoming.length > 0 && (
                  <section>
                    <p className="text-xs uppercase tracking-wide text-zinc-500">Demandes reçues</p>
                    {state.incoming.map((p) => (
                      <Person key={p.id} p={p} sub="veut être ton ami">
                        <button type="button" title="Accepter" className={iconBtn} onClick={() => void act(() => acceptFriend(serverUrl, p.id))}>
                          <Check className="w-4 h-4 text-emerald-400" />
                        </button>
                        <button type="button" title="Refuser" className={iconBtn} onClick={() => void act(() => removeFriend(serverUrl, p.id))}>
                          <X className="w-4 h-4" />
                        </button>
                      </Person>
                    ))}
                  </section>
                )}

                <section>
                  <p className="text-xs uppercase tracking-wide text-zinc-500">Mes amis ({state.friends.length})</p>
                  {state.friends.length === 0 && <p className="text-sm text-zinc-500 py-2">Ajoute un ami avec son pseudo et son numéro (Pseudo#1234).</p>}
                  {state.friends.map((f) => (
                    <Person
                      key={f.id}
                      p={f}
                      onProfile={onProfile ? () => onProfile(f) : undefined}
                      menu={() => [
                        { label: "Écrire", icon: MessageCircle, onClick: () => setChatWith(f.id) },
                        { label: "Inviter à jouer", icon: Swords, onClick: () => onInvite(f) },
                        { label: "Voir son profil", icon: UserRound, onClick: () => onProfile?.(f), hidden: !onProfile },
                        {
                          label: "Retirer de mes amis",
                          icon: UserMinus,
                          danger: true,
                          onClick: () => window.confirm(`Retirer ${f.name} de tes amis ?`) && void act(() => removeFriend(serverUrl, f.id)),
                        },
                        {
                          label: "Bloquer",
                          icon: Ban,
                          danger: true,
                          onClick: () => window.confirm(`Bloquer ${f.name} ? Il ne pourra plus t'écrire ni t'inviter.`) && void act(() => blockPlayer(serverUrl, f.id)),
                        },
                      ]}
                      sub={
                        f.invite ? (
                          <span className="text-amber-300">T'invite à jouer{f.invite.modeName ? ` (${f.invite.modeName})` : ""}</span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${STATUS[f.status].dot}`} />
                            {STATUS[f.status].label || seenAgo(f.lastSeen)}
                          </span>
                        )
                      }
                    >
                      {f.invite && (
                        <>
                          <button
                            type="button"
                            title={`Rejoindre la partie de ${f.name}`}
                            onClick={() => onAnswerInvite(f.invite!, true)}
                            className="px-2 py-1 rounded-lg bg-amber-500 text-white text-xs font-bold hover:bg-amber-600"
                          >
                            Jouer
                          </button>
                          <button
                            type="button"
                            title="Refuser l'invitation"
                            aria-label={`Refuser l'invitation de ${f.name}`}
                            onClick={() => onAnswerInvite(f.invite!, false)}
                            className={iconBtn}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button type="button" title="Message" className={`${iconBtn} relative`} onClick={() => setChatWith(f.id)}>
                        <MessageCircle className="w-4 h-4" />
                        {f.unread > 0 && (
                          <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                            {f.unread}
                          </span>
                        )}
                      </button>
                      <button type="button" title="L'inviter à une partie" className={iconBtn} onClick={() => onInvite(f)}>
                        <Swords className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        title="Retirer de mes amis"
                        className={iconBtn}
                        onClick={() => window.confirm(`Retirer ${f.name} de tes amis ?`) && void act(() => removeFriend(serverUrl, f.id))}
                      >
                        <UserMinus className="w-4 h-4" />
                      </button>
                    </Person>
                  ))}
                </section>

                {state.outgoing.length > 0 && (
                  <section>
                    <p className="text-xs uppercase tracking-wide text-zinc-500">Demandes envoyées</p>
                    {state.outgoing.map((p) => (
                      <Person key={p.id} p={p} sub="en attente">
                        <button type="button" title="Annuler" className={iconBtn} onClick={() => void act(() => removeFriend(serverUrl, p.id))}>
                          <X className="w-4 h-4" />
                        </button>
                      </Person>
                    ))}
                  </section>
                )}

                {state.blocked.length > 0 && (
                  <section>
                    <button type="button" className="text-xs text-zinc-500 hover:text-white underline underline-offset-4" onClick={() => setShowBlocked((v) => !v)}>
                      Joueurs bloqués ({state.blocked.length})
                    </button>
                    {showBlocked &&
                      state.blocked.map((p) => (
                        <Person key={p.id} p={p}>
                          <Btn kind="ghost" onClick={() => void act(() => unblockPlayer(serverUrl, p.id))}>
                            Débloquer
                          </Btn>
                        </Person>
                      ))}
                  </section>
                )}
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
