import { memo, useCallback, useState } from "react";
import FavoriteButton from "./FavoriteButton";
import { Modal } from "../../components/ui/Modal";
import { Link } from "react-router-dom";
import type { IMovie } from "./movie.interface";

interface Props {
  movie: IMovie;
}

function MovieCard({ movie }: Props) {
  const [isOpenTrailer, setIsOpenTrailer] = useState(false);
  const openTrailer = useCallback(() => setIsOpenTrailer(true), []);
  return (
    <div className="relative w-50 rounded-2xl overflow-hidden bg-neutral-900 shadow-lg">
      {isOpenTrailer && (
        <Modal onClose={() => setIsOpenTrailer(false)}>
          <iframe
            width="373"
            height="210"
            src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}?amp;controls=0`}
            title="YouTube video player"
            allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </Modal>
      )}
      <img
        src={movie.image}
        alt="Movie Poster"
        className="w-full h-auto object-cover"
      />
      <div className="absolute top-2 right-2 z-10 flex gap-2">
        <FavoriteButton />
        <button className="btn" onClick={openTrailer}>
          🎥
        </button>
        <Link to={`/movie/${movie.trailerYoutubeId}`} className="btn">
          🔗
        </Link>
      </div>
      <div className="absolute bottom-0 left-0 w-full text-sm p-2 to-transparent from-black/80 bg-linear-to-t text-white font-semibold">
        IMDb: {movie.rating}
      </div>
    </div>
  );
}

export default memo(MovieCard);
