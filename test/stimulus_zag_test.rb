# frozen_string_literal: true

require "minitest/autorun"
require "stimulus-zag"

class StimulusZagTest < Minitest::Test
  def test_has_a_version
    assert_match(/\A\d+\.\d+\.\d+/, StimulusZag::VERSION)
  end

  def test_ships_the_self_contained_bundle
    bundle = File.expand_path("../app/assets/javascripts/stimulus-zag.js", __dir__)
    assert File.exist?(bundle), "expected vendored bundle at #{bundle}"

    contents = File.read(bundle)
    assert_includes contents, "registerStimulusZag", "bundle should export the register helper"
    refute_match(/from\s*['"]@zag-js\//, contents, "@zag-js/* should be bundled, not left as bare imports")
  end

  def test_defines_the_engine_when_rails_is_available
    require "rails"
    require "stimulus_zag/engine"
    assert defined?(StimulusZag::Engine), "engine should be defined when Rails is present"
    assert StimulusZag::Engine < ::Rails::Engine
  end

  def test_engine_ships_an_importmap_config
    config = File.expand_path("../config/importmap.rb", __dir__)
    assert File.exist?(config)
    assert_includes File.read(config), %(pin "stimulus-zag")
  end
end
