# frozen_string_literal: true

require "rails/generators/base"

module StimulusZag
  module Generators
    # `rails g stimulus_zag:install`
    #
    # Registers the stimulus-zag controllers on the app's Stimulus application.
    # By default the gem serves a self-contained bundle, so no importmap edits are
    # needed. Pass `--cdn` to instead resolve the package and its Zag dependencies
    # from a CDN via importmap-rails.
    class InstallGenerator < ::Rails::Generators::Base
      DEFAULT_STIMULUS_ENTRY = "app/javascript/controllers/application.js"

      class_option :cdn, type: :boolean, default: false,
                         desc: "Pin from a CDN (granular per-package pins) instead of the vendored bundle"

      def register_controllers
        entry = DEFAULT_STIMULUS_ENTRY

        unless File.exist?(Rails.root.join(entry))
          say_status :skip, "#{entry} not found — add `registerStimulusZag(application)` to your Stimulus setup manually", :yellow
          return
        end

        if File.read(Rails.root.join(entry)).include?("registerStimulusZag")
          say_status :identical, entry, :blue
          return
        end

        inject_into_file entry, after: /Application\.start\(\).*\n/ do
          <<~JS
            import { registerStimulusZag } from "stimulus-zag"
            registerStimulusZag(application)
          JS
        end
      end

      def pin_from_cdn
        return unless options[:cdn]

        say <<~MSG

          To resolve stimulus-zag and its Zag dependencies from a CDN, run:

              bin/importmap pin stimulus-zag

          That writes granular pins to config/importmap.rb, which override the
          gem's vendored `stimulus-zag` pin.
        MSG
      end

      def show_readme
        say <<~MSG

          stimulus-zag installed.

          The gem serves a self-contained bundle and pins `stimulus-zag` for you,
          so importmap apps need no further changes. Author components with
          `data-controller="zag-*"` / `data-part` attributes — see the docs:

              https://mateomurphy.github.io/stimulus-zag/
        MSG
      end
    end
  end
end
