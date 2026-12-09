import { useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Check, Flag, Heart, MessageCircle, Quote, Share2, Trash2 } from "lucide-react"

import { likeReview, unlikeReview, deleteReview } from "../../../services/reviews.service"

const actionBase =
  "inline-flex items-center gap-1.5 text-xs font-semibold rounded-full border px-3.5 py-2 cursor-pointer transition-all active:scale-95"

const ReviewBody = ({ review, commentsCount }) => {
  const { id, content, likes = 0, likedByMe = false, isMine = false } = review

  const navigate = useNavigate()

  const [liked, setLiked] = useState(likedByMe)
  const [likesCount, setLikesCount] = useState(likes)
  const [copied, setCopied] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState("")

  // Estado que el servidor ya confirmó, y el que quiere ver el usuario
  const sync = useRef({
    inFlight: false,
    confirmed: likedByMe,
    confirmedLikes: likes,
    desired: likedByMe,
  })

  const handleShare = async () => {
    await navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const syncLike = async () => {
    const state = sync.current
    if (state.inFlight) return
    state.inFlight = true

    try {
      // Envía el estado deseado hasta que el servidor coincida con la pantalla
      while (state.desired !== state.confirmed) {
        const target = state.desired
        if (target) {
          await likeReview(id)
        } else {
          await unlikeReview(id)
        }
        state.confirmed = target
        state.confirmedLikes += target ? 1 : -1
      }
    } catch {
      // Vuelve al último estado confirmado por el servidor
      state.desired = state.confirmed
      setLiked(state.confirmed)
      setLikesCount(state.confirmedLikes)
    } finally {
      state.inFlight = false
    }
  }

  const handleLike = () => {
    const state = sync.current
    state.desired = !state.desired

    // La pantalla cambia al instante, siempre
    setLiked(state.desired)
    setLikesCount(
      state.confirmedLikes +
        (state.desired === state.confirmed ? 0 : state.desired ? 1 : -1),
    )

    syncLike()
  }

  const handleDelete = async () => {
    setDeleting(true)
    setDeleteError("")
    try {
      await deleteReview(id)
      navigate("/profile")
    } catch (error) {
      setDeleteError(error.response?.data?.error ?? "No se pudo eliminar la reseña.")
      setDeleting(false)
      setConfirmingDelete(false)
    }
  }

  return (
    <article className="bg-background-secondary border border-white/[0.07] rounded-2xl overflow-hidden">
      <div className="flex gap-4 p-5 sm:p-8">
        <p className="min-w-0 flex-1 text-base sm:text-xl text-secondary/95 leading-relaxed font-light whitespace-pre-line wrap-break-word max-w-prose">
          {content}
        </p>
        <Quote aria-hidden className="hidden sm:block w-10 h-10 shrink-0 text-primary/10 rotate-180 ml-auto" />
      </div>

      <div className="flex items-center gap-2 flex-wrap px-5 sm:px-8 py-4 bg-background/40 border-t border-white/6">
        <button
          onClick={handleLike}
          aria-pressed={liked}
          className={`${actionBase} ${liked ? "text-rose-400 border-rose-400/40 bg-rose-400/10" : "text-tertiary border-white/10 hover:text-rose-400 hover:border-rose-400/40"}`}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-rose-400" : ""}`} />
          {likesCount}
        </button>

        <a
          href="#comentarios"
          className={`${actionBase} text-tertiary border-white/10 hover:text-primary hover:border-primary/40`}
        >
          <MessageCircle className="w-4 h-4" />
          {commentsCount} {commentsCount === 1 ? "comentario" : "comentarios"}
        </a>

        <button
          onClick={handleShare}
          className={`${actionBase} ${copied ? "text-primary border-primary/40 bg-primary/10" : "text-tertiary border-white/10 hover:text-primary hover:border-primary/40"}`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          {copied ? "Link copiado" : "Compartir"}
        </button>

        {isMine ? (
          confirmingDelete ? (
            <span className="ml-auto inline-flex items-center gap-2 text-xs">
              <span className="text-tertiary">¿Eliminar reseña?</span>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="cursor-pointer rounded-full bg-red-500/20 px-3 py-2 font-semibold text-red-400 hover:bg-red-500/30 disabled:opacity-50"
              >
                {deleting ? "Eliminando..." : "Sí, eliminar"}
              </button>
              <button
                onClick={() => setConfirmingDelete(false)}
                disabled={deleting}
                className="cursor-pointer rounded-full px-3 py-2 font-semibold text-tertiary hover:text-secondary"
              >
                Cancelar
              </button>
            </span>
          ) : (
            <button
              onClick={() => setConfirmingDelete(true)}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-tertiary/70 transition-colors hover:bg-red-400/10 hover:text-red-400"
            >
              <Trash2 className="h-4 w-4" /> Eliminar
            </button>
          )
        ) : (
          <button
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-tertiary/70 rounded-full px-3 py-2 cursor-pointer hover:text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <Flag className="w-4 h-4" /> Reportar
          </button>
        )}
      </div>

      {deleteError && (
        <p role="alert" className="px-5 pb-4 text-sm text-red-400 sm:px-8">
          {deleteError}
        </p>
      )}
    </article>
  )
}

export default ReviewBody