# Drops site-only fields from the BibTeX shown to visitors.
module Jekyll
  module HideCustomBibtex
    def hideCustomBibtex(input)
      fields = @context.registers[:site].config['filtered_bibtex_keywords']
      fields.each { |field| input = input.gsub(/^.*\b#{field}\b *= *\{.*$\n/, '') }
      input
    end
  end
end

Liquid::Template.register_filter(Jekyll::HideCustomBibtex)
