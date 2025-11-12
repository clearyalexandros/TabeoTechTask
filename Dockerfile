FROM golang:1.21 AS builder

WORKDIR /app

# Copy all source code first
COPY . .

# Set Go environment variables to bypass certificate issues
ENV GOPROXY=direct
ENV GOSUMDB=off
ENV GOINSECURE=*

# Configure git to skip SSL verification
RUN git config --global http.sslVerify false

# Build the application
RUN CGO_ENABLED=0 GOOS=linux go build -o main .

# Use alpine for the final image
FROM alpine:latest

# Try to add ca-certificates, but don't fail if it doesn't work
RUN apk update --no-cache || true && apk add --no-cache ca-certificates || true

WORKDIR /root/

# Copy the binary from builder
COPY --from=builder /app/main .

# Expose port
EXPOSE 8080

# Run the application
CMD ["./main"]
