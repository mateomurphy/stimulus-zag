# frozen_string_literal: true

require "rails/engine"

module StimulusZag
  # Makes the self-contained `stimulus-zag.js` bundle available to a Rails app's
  # asset pipeline (Propshaft or Sprockets) and, when importmap-rails is present,
  # registers a `stimulus-zag` pin for it automatically.
  class Engine < ::Rails::Engine
    initializer "stimulus_zag.assets" do |app|
      if app.config.respond_to?(:assets)
        app.config.assets.precompile += %w[stimulus-zag.js]
      end
    end

    initializer "stimulus_zag.importmap", before: "importmap" do |app|
      if app.config.respond_to?(:importmap)
        app.config.importmap.paths << Engine.root.join("config/importmap.rb")
        app.config.importmap.cache_sweepers << Engine.root.join("app/assets/javascripts")
      end
    end
  end
end
