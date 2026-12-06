IMAGE = mi-web:1.0.0

ship: rmc rmi image run

image:
	docker build --build-arg VITE_FORMSPREE_ENDPOINT=$(VITE_FORMSPREE_ENDPOINT) --build-arg VITE_SITE_URL=$(VITE_SITE_URL) -t $(IMAGE) .
rmi:
	-docker rmi $(IMAGE)
run:
	docker container run --name mi-web -d -p 80:80 $(IMAGE)
rmc:
	-docker container stop mi-web
	-docker container rm mi-web
start:
	docker start mi-web
