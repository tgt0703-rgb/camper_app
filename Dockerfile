FROM ruby:3.3.6-slim-bookworm

RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    git \
    curl \
    libyaml-dev && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN gem install bundler -v 2.6.8

COPY backend/Gemfile backend/Gemfile.lock ./

RUN bundle install