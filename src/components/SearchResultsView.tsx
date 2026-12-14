import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Tag,
  BookOpen,
  AlertCircle,
  FileText,
  CheckCircle2,
  Phone,
  Keyboard,
  Shield,
  ShieldAlert,
  Send,
  Building2,
  Scale,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import {
  searchGlobalCatalog,
  GlobalSearchItem,
  SearchTopicCategory,
  normalizeString
} from '../data/searchDatabase';

interface SearchResultsViewProps {
  query: string;
  onClear: () => void;
  onNavigateToTab?: (
    tab:
      | 'script'
      | 'monitoria'
      | 'sistema'
      | 'procedimentos'
      | 'termos_judiciais'
      | 'canais'
      | 'dicas'
      | 'tabulacoes'
      | 'institucional',
    stageId?: number
  ) => void;
}

export const SearchResultsView: React.FC<SearchResultsViewProps> = ({
  query,
  onClear,
  onNavigateToTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  // Realizar busca global em todo o acervo do portal
  const results = useMemo(() => {
    return searchGlobalCatalog(query);
  }, [query]);

  // Agrupamento por tópicos / categorias
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: results.length };
    results.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [results]);

  // Lista de tópicos disponíveis com resultados
  const availableCategories: { id: string; label: string; icon: React.ReactNode }[] = [
    { id: 'todos', label: 'Todos os Tópicos', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'canais_robbu', label: 'Carteiro Digital Robbu & Canais', icon: <Send className="w-3.5 h-3.5" /> },
    { id: 'sistema_atalhos', label: 'Sistema CSLOG & Atalhos', icon: <Keyboard className="w-3.5 h-3.5" /> },
    { id: 'procedimentos', label: 'Procedimentos & Fraudes', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    { id: 'scripts', label: 'Scripts de Atendimento', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'dicas', label: 'Dicas de Argumentação', icon: <Tag className="w-3.5 h-3.5" /> },
    { id: 'objecoes', label: 'Roteiros & Objeções', icon: <Shield className="w-3.5 h-3.5" /> },
    { id: 'termos_juridicos', label: 'Termos Jurídicos', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'tabulacoes', label: 'Tabulações CSLOG', icon: <Tag className="w-3.5 h-3.5" /> },
    { id: 'monitoria', label: 'Monitoria & Qualidade', icon: <Scale className="w-3.5 h-3.5" /> },
    { id: 'institucional', label: 'Institucional', icon: <Building2 className="w-3.5 h-3.5" /> }
  ];

  // Filtrar categorias que possuem ao menos 1 resultado
  const visibleCategories = availableCategories.filter(
    cat => cat.id === 'todos' || (categoryCounts[cat.id] || 0) > 0
  );

  // Itens filtrados para exibição
  const filteredItems = useMemo(() => {
    if (selectedCategory === 'todos') return results;
    return results.filter(item => item.category === selectedCategory);
  }, [results, selectedCategory]);

  // Função avançada para destacar termos pesquisados preservando case e acentos
  const highlightText = (text: string) => {
    if (!query.trim()) return text;
    const cleanTokens = query
      .trim()
      .split(/\s+/)
      .filter(t => t.length > 0)
      .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

    if (cleanTokens.length === 0) return text;

    try {
      const regex = new RegExp(`(${cleanTokens.join('|')})`, 'gi');
      const parts = text.split(regex);
      return parts.map((part, i) =>
        regex.test(part) ? (
          <mark
            key={i}
            className="bg-amber-300 dark:bg-amber-400 text-slate-950 font-bold px-1 rounded shadow-2xs"
          >
            {part}
          </mark>
        ) : (
          part
        )
      );
    } catch (e) {
      return text;
    }
  };

  // Ícone por categoria
  const getCategoryIcon = (category: SearchTopicCategory) => {
    switch (category) {
      case 'canais_robbu':
        return <Send className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'sistema_atalhos':
        return <Keyboard className="w-4 h-4 text-blue-600 dark:text-blue-300" />;
      case 'procedimentos':
        return <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'scripts':
        return <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'dicas':
        return <Tag className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'objecoes':
        return <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'termos_juridicos':
        return <BookOpen className="w-4 h-4 text-slate-600 dark:text-slate-300" />;
      case 'tabulacoes':
        return <Tag className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case 'monitoria':
        return <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'institucional':
        return <Building2 className="w-4 h-4 text-slate-700 dark:text-slate-300" />;
      default:
        return <Search className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header com Resumo Global da Busca */}
      <div className="bg-white dark:bg-[#0a1633] border border-slate-200 dark:border-[#1e3a6e] rounded-xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-[#162750] text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0 border border-blue-200/60 dark:border-[#234584]">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-[#162750] px-2 py-0.5 rounded border border-blue-200/60 dark:border-[#234584]">
                Busca Global em Todo o Portal
              </span>
              <span className="text-xs text-slate-400 dark:text-blue-300">
                {results.length} resultado(s)
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1">
              Resultados para: <span className="text-blue-600 dark:text-blue-300">"{query}"</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-blue-200 mt-0.5">
              Pesquisa completa em Robbu, Canais, Atalhos CSLOG, Procedimentos, Scripts, Tabulações e Monitoria.
            </p>
          </div>
        </div>

        <button
          onClick={onClear}
          className="self-start sm:self-auto px-3.5 py-2 text-xs font-bold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#162750] dark:hover:bg-[#1e3a6e] text-slate-700 dark:text-white transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200 dark:border-[#234584] shadow-2xs"
        >
          <X className="w-4 h-4" />
          <span>Limpar Pesquisa</span>
        </button>
      </div>

      {/* Navegação de Tópicos / Abas de Devolução por Assunto */}
      {results.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
          {visibleCategories.map(cat => {
            const count = categoryCounts[cat.id] || 0;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 shrink-0 border ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white dark:bg-[#0a1633] text-slate-600 dark:text-blue-200 border-slate-200 dark:border-[#1e3a6e] hover:bg-slate-50 dark:hover:bg-[#162750]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 dark:bg-[#162750] text-slate-700 dark:text-blue-200'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Conteúdo de Resultados */}
      {results.length === 0 ? (
        <div className="bg-white dark:bg-[#0a1633] border border-slate-200 dark:border-[#1e3a6e] rounded-xl p-10 text-center text-slate-500 dark:text-blue-200 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-[#162750] flex items-center justify-center mx-auto text-slate-400 dark:text-blue-300">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-white">
              Nenhum resultado encontrado para "{query}"
            </h3>
            <p className="text-xs text-slate-500 dark:text-blue-300 mt-1 max-w-md mx-auto">
              Experimente buscar por outros termos como:{' '}
              <span className="font-semibold text-blue-600 dark:text-blue-300">
                robbu, 34191, itaú, carteiro, f7, fraude, falecido, metlife, endereço, 1549, serasa
              </span>
              .
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-blue-300 px-1">
            <span>
              Exibindo <strong>{filteredItems.length}</strong> resultado(s) no tópico selecionado
            </span>
            {selectedCategory !== 'todos' && (
              <button
                onClick={() => setSelectedCategory('todos')}
                className="text-blue-600 dark:text-blue-300 hover:underline font-semibold cursor-pointer"
              >
                Ver todos os tópicos
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#0a1633] border border-slate-200 dark:border-[#1e3a6e] hover:border-blue-400 dark:hover:border-blue-400 rounded-xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100 dark:border-[#162750]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="p-1 rounded-md bg-slate-100 dark:bg-[#162750] border border-slate-200 dark:border-[#234584] shrink-0">
                      {getCategoryIcon(item.category)}
                    </span>
                    <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-[#162750] px-2 py-0.5 rounded border border-blue-200/60 dark:border-[#234584]">
                      {item.categoryLabel}
                    </span>
                    {item.badge && (
                      <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-200/80 dark:border-emerald-800">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {onNavigateToTab && (
                    <button
                      onClick={() => onNavigateToTab(item.tabTarget, item.stageId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold text-blue-700 dark:text-white bg-blue-50 hover:bg-blue-100 dark:bg-[#162750] dark:hover:bg-[#1e3a6e] border border-blue-200 dark:border-[#234584] transition-colors cursor-pointer self-start sm:self-auto shrink-0 shadow-2xs group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600"
                    >
                      <span>Acessar Tópico</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  )}
                </div>

                <div className="mt-3">
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                    {highlightText(item.title)}
                  </h4>

                  {item.subtitle && (
                    <p className="text-xs font-semibold text-slate-500 dark:text-blue-200 mt-0.5">
                      {highlightText(item.subtitle)}
                    </p>
                  )}

                  <p className="text-xs sm:text-xs text-slate-700 dark:text-slate-200 leading-relaxed mt-2.5">
                    {highlightText(item.content)}
                  </p>

                  {item.extraInfo && (
                    <div className="mt-3 p-2.5 bg-slate-50 dark:bg-[#162750] rounded-lg border border-slate-200/80 dark:border-[#234584] text-xs text-slate-600 dark:text-blue-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 dark:text-white">Destaque:</span>
                        <span>{highlightText(item.extraInfo)}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 dark:text-blue-300">
                        {item.tabTarget.toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
