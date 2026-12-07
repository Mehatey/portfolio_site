# frozen_string_literal: true

# Render the actual Jekyll pages without recopying the unrelated bundled demos.
# GitHub Actions still runs the normal complete production build for releases.
require 'jekyll'
require 'fileutils'

root = File.expand_path('..', __dir__)
site = Jekyll::Site.new(Jekyll.configuration('source' => root, 'destination' => File.join(root, '_site')))
site.reset
site.read
site.generate
site.render
pages = ARGV.empty? ? site.pages : site.pages.select { |page| ARGV.include?(page.url) }
pages.each { |page| page.write(site.dest) }

%w[assets/css/edge-dock.css assets/js/edge-dock.js assets/js/hand.js assets/js/visible-timeline.js
   assets/js/project-evidence-player.js].each do |relative|
  source = File.join(root, relative)
  next unless File.file?(source)

  target = File.join(site.dest, relative)
  FileUtils.mkdir_p(File.dirname(target))
  FileUtils.cp(source, target)
end
puts "Portfolio preview: #{pages.length} real Jekyll pages rendered; unrelated static demos retained."
