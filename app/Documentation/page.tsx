"use client"

import { articles } from "@/Blog/data/articles"
import { categories } from "@/Blog/data/categories"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowRight, Clock, Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"

const ARTICLES_PAR_PAGE = 9

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('recent')
  const [currentPage, setCurrentPage] = useState(1)

  // 🔍 FILTRER LES ARTICLES
  const filteredArticles = useMemo(() => {
    return articles
      .filter((article) => {
        const matchesSearch =
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesCategory =
          selectedCategory === 'all' || article.category === selectedCategory

        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        if (sortBy === 'recent') {
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        }
        return a.title.localeCompare(b.title)
      })
  }, [searchTerm, selectedCategory, sortBy])

  // 📄 CALCULER LA PAGINATION
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PAR_PAGE)
  const startIdx = (currentPage - 1) * ARTICLES_PAR_PAGE
  const endIdx = startIdx + ARTICLES_PAR_PAGE
  const paginatedArticles = filteredArticles.slice(startIdx, endIdx)

  // 🔘 HANDLERS PAGINATION
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePageClick = (page: number) => {
    setCurrentPage(page)
  }

  // 📊 GÉNÉRER LES NUMÉROS DE PAGE
  const getPageNumbers = () => {
    const pages: (number | string)[] = []

    if (totalPages <= 5) {
      // Si ≤ 5 pages : afficher tous les numéros
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      // Si > 5 pages : smart pagination
      if (currentPage <= 3) {
        // Pages 1-5 + ... + lastPage
        for (let i = 1; i <= 5; i++) pages.push(i)
        pages.push('...')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        // 1 + ... + (lastPage-4 to lastPage)
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        // 1 + ... + (current-1 to current+1) + ... + lastPage
        pages.push(1)
        pages.push('...')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      }
    }

    return pages
  }

  return (
    <section className="section">
      <div className="container flex flex-col gap-8">

        {/* ===================== 🔴 BLOC 1: HERO SECTION ===================== */}
        <div className="text-center space-y-6 mb-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Blog & Actualités
          </h1>

          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Conseils, tutoriels et tendances pour optimiser votre productivité avec TaskFlow
          </p>

          {/* INPUT RECHERCHE HERO */}
          <div className="flex justify-center pt-4">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />

              <Input
                placeholder="Rechercher un article..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1) // Reset pagination on search
                }}
                className="pl-10 bg-surface border-primary/20 focus:border-primary/50 h-11"
              />

              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-surface/80 border border-primary/20 rounded text-text-secondary">
                ⌘K
              </kbd>
            </div>
          </div>
        </div>

        {/* ===================== 🟡 BLOC 2: FILTRES ===================== */}
        <div className="bg-surface/50 border border-primary/10 rounded-xl p-6 space-y-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">

            {/* SELECT CATÉGORIES */}
            <div className="w-full md:w-64">
              <label className="text-xs text-text-secondary font-semibold block mb-2">
                Catégorie
              </label>
              <Select
                value={selectedCategory}
                onValueChange={(value) => {
                  setSelectedCategory(value)
                  setCurrentPage(1) // Reset pagination on filter
                }}
              >
                <SelectTrigger className="bg-surface border-primary/20 focus:border-primary/50">
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SORT DROPDOWN */}
            <div className="w-full md:w-64">
              <label className="text-xs text-text-secondary font-semibold block mb-2">
                Trier par
              </label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="bg-surface border-primary/20 focus:border-primary/50">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Plus récent</SelectItem>
                  <SelectItem value="alphabetic">Alphabétique A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* STAT ARTICLES */}
            <div className="w-full md:w-auto md:ml-auto flex items-end justify-between md:justify-end">
              <p className="text-sm text-text-secondary font-medium">
                <span className="text-primary font-bold">{filteredArticles.length}</span>{' '}
                article{filteredArticles.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* ===================== 🟢 BLOC 3: GRID D'ARTICLES ===================== */}
        {paginatedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {paginatedArticles.map((article) => (
              <Link
                href={`/blog/${article.slug}`}
                key={article.id}
                className="group"
              >
                <Card className="h-full overflow-hidden bg-surface/50 border-primary/10 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">

                  {/* IMAGE */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 z-10" />
                    <Image
                      src={article.image}
                      fill
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />

                    {/* BADGE CATÉGORIE */}
                    <Badge className="absolute top-4 left-4 bg-primary text-white z-20">
                      {article.category}
                    </Badge>
                  </div>

                  <CardContent className="p-6 space-y-4 flex flex-col h-auto">

                    {/* TITRE */}
                    <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors duration-200 line-clamp-2">
                      {article.title}
                    </h3>

                    {/* EXCERPT */}
                    <p className="text-text-secondary text-sm line-clamp-2 flex-grow">
                      {article.excerpt}
                    </p>

                    {/* AUTEUR + DATE */}
                    <div className="flex items-center gap-3 pt-4 border-t border-primary/10">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white shrink-0">
                        {article.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-text-primary font-medium truncate">
                          {article.author}
                        </p>
                        <p className="text-xs text-text-secondary truncate">
                          {article.role}
                        </p>
                      </div>
                    </div>

                    {/* DATE + TEMPS DE LECTURE */}
                    <div className="flex items-center gap-4 text-xs text-text-secondary">
                      <div className="flex items-center gap-1">
                        {/* Calendar icon peut être remplacé par Calendar de lucide-react */}
                        📅
                        {new Date(article.date).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </div>
                    </div>

                    {/* BUTTON LIRE */}
                    <Button
                      variant="ghost"
                      className="w-full group/btn text-primary hover:text-white hover:bg-primary/20 mt-2 transition-all duration-200"
                    >
                      Lire l'article
                      <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">
              Aucun article ne correspond à votre recherche.
            </p>
            <Button
              variant="ghost"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
                setCurrentPage(1)
              }}
              className="mt-4 text-primary"
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}

        {/* ===================== 🔵 BLOC 4: PAGINATION ===================== */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
            {/* BOUTON PRÉCÉDENT */}
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="gap-2 disabled:opacity-50"
            >
              ← Précédent
            </Button>

            {/* NUMÉROS PAGES */}
            {getPageNumbers().map((page, idx) =>
              page === '...' ? (
                <span key={`dots-${idx}`} className="text-text-secondary px-2">
                  {page}
                </span>
              ) : (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handlePageClick(page as number)}
                  className="w-10 h-10"
                >
                  {page}
                </Button>
              )
            )}

            {/* BOUTON SUIVANT */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="gap-2 disabled:opacity-50"
            >
              Suivant →
            </Button>
          </div>
        )}

      </div>
    </section>
  )
}