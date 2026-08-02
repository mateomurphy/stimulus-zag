# frozen_string_literal: true

require "stimulus_zag/version"
require "stimulus_zag/engine" if defined?(Rails::Engine)

# stimulus-zag ships its behavior as a JavaScript library; this gem exists to
# deliver that library to a Rails app (asset pipeline + importmap) and to
# generate the small amount of wiring an app needs. There is no Ruby runtime API.
module StimulusZag
end
