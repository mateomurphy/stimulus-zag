# frozen_string_literal: true

require_relative "lib/stimulus_zag/version"

Gem::Specification.new do |spec|
  spec.name        = "stimulus-zag"
  spec.version     = StimulusZag::VERSION
  spec.authors     = ["Mateo Murphy"]
  spec.email       = ["33degrees@gmail.com"]

  spec.summary     = "Headless, accessible Stimulus components powered by Zag.js, for Rails."
  spec.description = "Delivers the stimulus-zag JavaScript library to a Rails app: a self-contained " \
                     "bundle served through the asset pipeline, an importmap pin, and an install generator."
  spec.homepage    = "https://github.com/mateomurphy/stimulus-zag"
  spec.license     = "MIT"

  spec.metadata = {
    "source_code_uri" => spec.homepage,
    "documentation_uri" => "https://mateomurphy.github.io/stimulus-zag/",
    "rubygems_mfa_required" => "true",
  }

  spec.required_ruby_version = ">= 3.0"

  # The vendored JS bundle is a build artifact, so list files explicitly rather
  # than via `git ls-files` (which would exclude it if gitignored).
  spec.files = [
    "lib/stimulus-zag.rb",
    "lib/stimulus_zag/version.rb",
    "lib/stimulus_zag/engine.rb",
    "lib/generators/stimulus_zag/install/install_generator.rb",
    "config/importmap.rb",
    "app/assets/javascripts/stimulus-zag.js",
    "LICENSE",
    "README.md",
  ]
  spec.require_paths = ["lib"]

  spec.add_dependency "railties", ">= 6.1"
end
