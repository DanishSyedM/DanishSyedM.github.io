# {% paper_entry %} renders the bibliography entry named by the page's
# `bib_key` with the `paper_header` template.
# {% paper_entry paper_card %} inside `{% for paper in site.papers %}` renders
# the entry of each paper with another template, for index pages.
# jekyll-scholar parses its tag arguments once, so a query built from a
# variable needs this small wrapper.
module Jekyll
  class PaperEntryTag < Liquid::Tag
    def initialize(tag_name, markup, tokens)
      super
      @template = markup.strip.empty? ? 'paper_header' : markup.strip
    end

    def render(context)
      doc = context['paper'] || context.registers[:page]
      key = (doc && doc['bib_key']).to_s.strip
      return '' if key.empty?

      tag = "{% bibliography --query @*[key=#{key}] --template #{@template} --group_by none %}"
      Liquid::Template.parse(tag).render(context)
    end
  end
end

Liquid::Template.register_tag('paper_entry', Jekyll::PaperEntryTag)
