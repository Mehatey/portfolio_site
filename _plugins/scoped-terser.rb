# frozen_string_literal: true

# jekyll-terser 0.2.3 has no exclude option. It converts every .js static file,
# including already bundled demos and the entire vendored Three.js tree.
# Restore ordinary copying for those files after generators have run. Their
# original bytes and public paths remain intact. Only portfolio-owned scripts
# under assets/js need production minification; previews need none.
Jekyll::Hooks.register :site, :post_render do |site|
  next unless defined?(Jekyll::Terser::JSFile)

  restored = 0
  site.static_files.map! do |file|
    next file unless file.is_a?(Jekyll::Terser::JSFile)

    relative = file.path.delete_prefix("#{site.source}/")
    next file if Jekyll.env == 'production' && relative.start_with?('assets/js/')

    restored += 1
    Jekyll::StaticFile.new(site, site.source, File.dirname(relative), File.basename(relative))
  end
  Jekyll.logger.info 'ScopedTerser:', "#{restored} scripts copied unchanged (#{Jekyll.env})"
end
