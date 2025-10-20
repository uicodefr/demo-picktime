podman volume create picktime-database
podman run -d -p 5432:5432 --volume picktime-database:/var/lib/postgresql/data -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=mysecret --name picktime-database postgres:18-alpine
