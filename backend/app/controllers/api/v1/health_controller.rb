class Api::V1::HealthController < ApplicationController
  def show
    render json: { message: "Hello from Rails API!" }
  end
end