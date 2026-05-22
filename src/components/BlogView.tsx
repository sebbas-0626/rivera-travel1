import React, { useState } from "react";
import { BookOpen, Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";

export const BlogView: React.FC = () => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const handleShare = (title: string) => {
    if (navigator.share) {
      navigator.share({
        title,
        text: "Lee este interesante reporte de viaje de Rivera Travel"
      }).catch(() => {});
    } else {
      alert("¡Enlace copiado! Comparte con tus amigos viajeros.");
    }
  };

  const featuredPost = BLOG_POSTS[0];
  const sidePosts = BLOG_POSTS.slice(1);

  return (
    <div className="flex-1 bg-stone-warm py-12" id="blog-view-container">
      
      {/* If an article is selected to READ in full */}
      {activePost ? (
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-6">
          <button
            id="back-to-blog-list-btn"
            onClick={() => { setActivePost(null); window.scrollTo(0, 0); }}
            className="flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-green-jungle transition-colors uppercase font-mono tracking-wider mb-8 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a Relatos</span>
          </button>

          {/* Header Metadata */}
          <div className="space-y-4">
            <span className="rounded bg-emerald-50 text-emerald-800 border border-emerald-500/10 px-2.5 py-1 text-xs font-bold font-mono uppercase">
              {activePost.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
              {activePost.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 border-b border-stone-200 pb-6 pt-2">
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{activePost.publishDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{activePost.readTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                <span>{activePost.author}</span>
              </div>
              <button
                id="share-article-btn"
                onClick={() => handleShare(activePost.title)}
                className="ml-auto text-stone-500 hover:text-stone-900 flex items-center gap-1"
                title="Compartir nota"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Compartir</span>
              </button>
            </div>
          </div>

          {/* Main Visual Frame */}
          <div className="my-8 aspect-h-9 aspect-w-16 overflow-hidden rounded-2xl bg-stone-100 h-96">
            <img
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Full content with beautiful margins */}
          <div className="prose prose-stone max-w-none text-stone-750 space-y-6 leading-relaxed text-base sm:text-lg">
            {activePost.content.split("\n\n").map((para, pIndex) => (
              <p key={pIndex}>{para}</p>
            ))}
          </div>

          {/* Author Board */}
          <div className="mt-12 p-6 rounded-2xl border border-stone-200 bg-white flex items-center gap-4 shadow-xs">
            <div className="h-12 w-12 rounded-full bg-stone-200 flex items-center justify-center font-serif text-lg font-bold text-stone-700">
              {activePost.author.charAt(0)}
            </div>
            <div>
              <span className="block text-xs font-mono uppercase tracking-wider text-[#6c757d]">Articulista Autoridad</span>
              <span className="text-base font-bold text-stone-900">{activePost.author}</span>
              <p className="text-xs text-stone-500 mt-0.5">Representante de campo y cronista de biodiversidad en Rivera Travel.</p>
            </div>
          </div>
        </article>
      ) : (
        // Standard Blog Layout
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Hero Banner */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 uppercase bg-stone-100 px-3 py-1.5 rounded-full inline-block">
              Crónicas y Saberes
            </span>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-green-jungle sm:text-5xl mt-3">
              Relatos que Inspiran Tu Próximo Destino
            </h1>
            <p className="mt-4 text-lg text-stone-600">
              Reportajes de viaje, guías locales exhaustivas y crónicas culturales elaboradas con amor directamente desde la profundidad de los territorios colombianos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left Big Column: Featured Article */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-[#6c757d] border-b border-stone-200 pb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-orange-600" />
                <span>Artículo Destacado de la Semana</span>
              </h2>

              <div
                id={`featured-blog-card-${featuredPost.id}`}
                onClick={() => { setActivePost(featuredPost); window.scrollTo(0, 0); }}
                className="group cursor-pointer flex flex-col rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-h-9 aspect-w-16 h-72 sm:h-96 bg-stone-100">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-101"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-orange-600 px-3.5 py-1 text-xs font-bold text-white uppercase tracking-wider shadow-md">
                    {featuredPost.category}
                  </span>
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex gap-4 text-xs text-stone-400 font-mono">
                    <span>{featuredPost.publishDate}</span>
                    <span>•</span>
                    <span>{featuredPost.readTime}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 group-hover:text-green-jungle transition-colors">
                    {featuredPost.title}
                  </h3>

                  <p className="text-sm text-stone-550 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center gap-1 text-sm font-bold text-emerald-800 group-hover:underline pt-2">
                    <span>Leer Artículo Completo</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Secondary Side Rail */}
            <div className="space-y-6">
              <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-[#6c757d] border-b border-stone-200 pb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-green-jungle" />
                <span>Lecturas Recomendadas</span>
              </h2>

              <div className="space-y-6">
                {sidePosts.map((post) => (
                  <div
                    key={post.id}
                    id={`side-blog-card-${post.id}`}
                    onClick={() => { setActivePost(post); window.scrollTo(0, 0); }}
                    className="group cursor-pointer bg-white rounded-2xl border border-stone-200/80 p-5 shadow-xs hover:shadow-md hover:border-stone-300 transition-all duration-300 space-y-3"
                  >
                    <div className="aspect-h-3 aspect-w-4 rounded-xl overflow-hidden h-40 bg-stone-150">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-green-jungle">
                        {post.category}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-stone-900 group-hover:text-green-jungle transition-colors leading-snug">
                        {post.title}
                      </h4>
                      <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 pt-1.5 text-[10px] text-stone-400 font-mono">
                        <span>{post.publishDate}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
